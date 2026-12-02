import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { DataService, AuthUser } from './service';
import type {
  PatientSummary, PhraseField, QuickPhrase, TaskInput, TaskQuery, TaskRow,
  CryoRow, Embryo, EmbryoTransfer, FertilityCycle as FC, FertilityProfile, FertilityWorklistRow, SemenAnalysis, StimulationMonitoring,
  LabResult, MenopauseAssessment, UrogynAssessment,
  CervicalScreening, Colposcopy, GynProcedure, GynProfile, GynUltrasound, GynVisitRow, GynWorklistRow,
  FetalBiometry, LabourObservation, PostnatalVisitRow,
  AntenatalVisitRow, Delivery, FetalAssessment, Newborn, ObstetricWorklistRow, Pregnancy,
  AccessGrant, AuditEvent, Clinic, DashboardStats, DocumentMeta, MyAccess, Patient,
  PatientClinical, Profile, ResearchProject, StaffMember,
  PmbCard, PmbFollowup, PmbWorklistRow,
  FetalMedicineDetail, FmAnomalyScan, FmCfdna, FmDoppler, FmFirstTrimester, FmProcedure, FmWorklistRow,
} from './types';
import { buildStoragePath, MAX_UPLOAD_BYTES, sha256Hex } from '@/lib/files';

const BUCKET = 'patient-documents';
const SIGNED_URL_TTL_SECONDS = 60;

function check<T>(res: { data: T; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message);
  return res.data;
}

/** Escape user input for PostgREST `or=(...ilike...)` filters. */
function ilikeTerm(s: string): string {
  return s.replace(/[%_,()\\]/g, ' ').trim();
}

/** Every table included in a full backup export (document files are stored separately). */
export const EXPORT_TABLES = [
  'clinics', 'profiles', 'clinic_memberships', 'patients', 'patient_access_grants', 'encounters', 'documents',
  'pregnancies', 'antenatal_visits', 'fetal_assessments', 'fetal_biometry', 'labour_observations', 'deliveries', 'newborns', 'postnatal_visits',
  'gyn_profiles', 'gyn_visits', 'gyn_ultrasounds', 'cervical_screenings', 'colposcopies', 'gyn_procedures', 'lab_results',
  'menopause_assessments', 'urogyn_assessments', 'pmb_cards', 'pmb_followups',
  'patient_allergies', 'patient_problems', 'patient_medications', 'clinic_tasks', 'quick_phrases',
  'fertility_profiles', 'semen_analyses', 'fertility_cycles', 'stimulation_monitoring', 'embryos', 'embryo_transfers',
  'fm_first_trimester', 'fm_anomaly_scans', 'fm_dopplers', 'fm_cfdna', 'fm_procedures',
  'research_projects', 'research_project_members', 'research_enrollments', 'audit_log',
] as const;

export class SupabaseService implements DataService {
  readonly mode = 'supabase' as const;
  private sb: SupabaseClient;

  constructor(url: string, anonKey: string) {
    this.sb = createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  }

  // --- auth ---------------------------------------------------------------
  async getCurrentUser(): Promise<AuthUser | null> {
    const { data } = await this.sb.auth.getUser();
    return data.user ? { id: data.user.id, email: data.user.email ?? null } : null;
  }

  onAuthChange(cb: (user: AuthUser | null) => void): () => void {
    const { data } = this.sb.auth.onAuthStateChange((_event, session) => {
      cb(session?.user ? { id: session.user.id, email: session.user.email ?? null } : null);
    });
    return () => data.subscription.unsubscribe();
  }

  async signInWithPassword(email: string, password: string) {
    const { error } = await this.sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
  }

  /** Edge functions return JSON errors with a non-2xx status; surface the message. */
  private async invoke<T>(name: string, body: Record<string, unknown>): Promise<T> {
    const { data, error } = await this.sb.functions.invoke(name, { body });
    if (error) {
      let message = error.message;
      try {
        const ctx = (error as { context?: Response }).context;
        const j = ctx ? await ctx.json() as { error?: string; locked_until?: string } : null;
        if (j?.error) message = j.locked_until ? `locked:${j.locked_until}` : j.error;
      } catch { /* keep the generic message */ }
      throw new Error(message);
    }
    return data as T;
  }

  async signInWithCode(code: string) {
    const s = await this.invoke<{ access_token: string; refresh_token: string }>('code-login', { code });
    const { error } = await this.sb.auth.setSession(s);
    if (error) throw new Error(error.message);
  }

  async bootstrapOwner(input: Parameters<DataService['bootstrapOwner']>[0]) {
    return (await this.invoke<{ code: string }>('staff-admin', { action: 'bootstrap', ...input })).code;
  }

  async sendPasswordReset(email: string) {
    const { error } = await this.sb.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}settings`,
    });
    if (error) throw new Error(error.message);
  }

  async signOut() {
    await this.sb.auth.signOut();
  }

  // --- identity -------------------------------------------------------------
  async getMyAccess(): Promise<MyAccess | null> {
    return check(await this.sb.rpc('get_my_access')) as MyAccess | null;
  }

  async getMyProfile(): Promise<Profile | null> {
    const user = await this.getCurrentUser();
    if (!user) return null;
    return check(await this.sb.from('profiles').select('*').eq('id', user.id).maybeSingle()) as Profile | null;
  }

  async updateMyProfile(patch: Partial<Profile>) {
    const user = await this.getCurrentUser();
    if (!user) throw new Error('Not authenticated');
    check(await this.sb.from('profiles').update(patch).eq('id', user.id));
  }

  async listClinics(): Promise<Clinic[]> {
    return check(await this.sb.from('clinics').select('id, code, name_en, name_ar, is_active').order('name_en')) as Clinic[];
  }

  async listProfiles(ids?: string[]): Promise<Profile[]> {
    let q = this.sb.from('profiles').select('*').order('full_name_en');
    if (ids?.length) q = q.in('id', ids);
    return check(await q) as Profile[];
  }

  // --- dashboard ------------------------------------------------------------
  async dashboardStats(clinicId?: string | null): Promise<DashboardStats> {
    return check(await this.sb.rpc('dashboard_stats', { p_clinic: clinicId ?? null })) as DashboardStats;
  }

  // --- patients -------------------------------------------------------------
  async listPatients({ search, specialty, clinicId, archived = false, limit = 100 }: Parameters<DataService['listPatients']>[0]) {
    let q = this.sb.from('patients').select('*').order('updated_at', { ascending: false }).limit(limit);
    q = archived ? q.not('deleted_at', 'is', null) : q.is('deleted_at', null);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    if (specialty && specialty !== 'all') q = q.contains('specialties', [specialty]);
    const term = search ? ilikeTerm(search) : '';
    if (term) {
      const p = `%${term}%`;
      q = q.or(
        ['mrn', 'first_name_en', 'last_name_en', 'first_name_ar', 'last_name_ar', 'phone', 'national_id']
          .map((c) => `${c}.ilike.${p}`)
          .join(','),
      );
    }
    return check(await q) as Patient[];
  }

  async getPatient(id: string) {
    return check(await this.sb.from('patients').select('*').eq('id', id).maybeSingle()) as Patient | null;
  }

  async createPatient(input: Parameters<DataService['createPatient']>[0]) {
    return check(await this.sb.from('patients').insert(input).select('*').single()) as Patient;
  }

  async updatePatient(id: string, patch: Parameters<DataService['updatePatient']>[1]) {
    return check(await this.sb.from('patients').update(patch).eq('id', id).select('*').single()) as Patient;
  }

  async archivePatient(id: string) {
    check(await this.sb.from('patients').update({ deleted_at: new Date().toISOString() }).eq('id', id));
  }

  async restorePatient(id: string) {
    check(await this.sb.from('patients').update({ deleted_at: null }).eq('id', id));
  }

  async getPatientClinical(id: string): Promise<PatientClinical> {
    const [pregnancies, cycles, fetal, encounters] = await Promise.all([
      this.sb.from('pregnancies').select('*').eq('patient_id', id).order('created_at', { ascending: false }),
      this.sb.from('fertility_cycles').select('*').eq('patient_id', id).order('start_date', { ascending: false }),
      this.sb.from('fetal_assessments').select('*').eq('patient_id', id).order('performed_at', { ascending: false }),
      this.sb.from('encounters')
        .select('id, patient_id, clinic_id, specialty, encounter_type, encounter_at, provider_id, is_private, status, chief_complaint, assessment, plan')
        .eq('patient_id', id).order('encounter_at', { ascending: false }).limit(50),
    ]);
    return {
      pregnancies: check(pregnancies),
      fertility_cycles: check(cycles),
      fetal_assessments: check(fetal),
      encounters: check(encounters),
    } as PatientClinical;
  }

  // --- documents --------------------------------------------------------------
  async listDocuments(patientId: string) {
    return check(
      await this.sb.from('documents').select('*').eq('patient_id', patientId).is('deleted_at', null)
        .order('uploaded_at', { ascending: false }),
    ) as DocumentMeta[];
  }

  async uploadDocument(patient: { id: string; clinic_id: string }, file: File, meta: Parameters<DataService['uploadDocument']>[2]) {
    if (file.size > MAX_UPLOAD_BYTES) throw new Error('File exceeds the 50 MB limit');
    const id = crypto.randomUUID();
    const path = buildStoragePath(patient.clinic_id, patient.id, file.name, id);
    const up = await this.sb.storage.from(BUCKET).upload(path, file, {
      contentType: file.type || 'application/octet-stream',
      upsert: false,
    });
    if (up.error) throw new Error(up.error.message);
    const row = {
      id,
      patient_id: patient.id,
      clinic_id: patient.clinic_id,
      storage_path: path,
      file_name: file.name,
      mime_type: file.type || 'application/octet-stream',
      size_bytes: file.size,
      category: meta.category,
      description: meta.description || null,
      is_private: meta.is_private ?? false,
      context: meta.context ?? null,
      sha256: await sha256Hex(file),
    };
    // Orphaned objects (upload ok, metadata insert failed) are swept by a
    // scheduled maintenance job; clients cannot delete stored objects.
    return check(await this.sb.from('documents').insert(row).select('*').single()) as DocumentMeta;
  }

  async getDocumentUrl(doc: DocumentMeta, opts?: { audit?: boolean }) {
    const { data, error } = await this.sb.storage.from(BUCKET).createSignedUrl(doc.storage_path, SIGNED_URL_TTL_SECONDS);
    if (error) throw new Error(error.message);
    if (opts?.audit !== false) void this.logAccess('DOWNLOAD', doc.patient_id, 'documents', doc.id);
    return data.signedUrl;
  }

  async archiveDocument(id: string) {
    check(await this.sb.from('documents').update({ deleted_at: new Date().toISOString() }).eq('id', id));
  }

  // --- sharing ----------------------------------------------------------------
  async listGrants(patientId: string) {
    return check(
      await this.sb.from('patient_access_grants').select('*').eq('patient_id', patientId)
        .order('granted_at', { ascending: false }),
    ) as AccessGrant[];
  }

  async createGrant(input: Parameters<DataService['createGrant']>[0]) {
    check(await this.sb.from('patient_access_grants').insert(input));
  }

  async revokeGrant(id: string) {
    check(await this.sb.from('patient_access_grants').update({ revoked_at: new Date().toISOString() }).eq('id', id));
  }

  async requestEmergencyAccess(patientId: string, reason: string, hours: number) {
    check(await this.sb.rpc('request_emergency_access', { p_patient_id: patientId, p_reason: reason, p_hours: hours }));
  }

  // --- audit -----------------------------------------------------------------
  async logAccess(action: 'VIEW' | 'DOWNLOAD' | 'PRINT' | 'EXPORT', patientId: string, table?: string, recordId?: string) {
    await this.sb.rpc('log_access_event', {
      p_action: action, p_patient_id: patientId, p_table_name: table ?? null, p_record_id: recordId ?? null,
    });
  }

  async listAudit({ patientId, clinicId, limit = 100 }: { patientId?: string; clinicId?: string | null; limit?: number }) {
    let q = this.sb.from('audit_log')
      .select('id, occurred_at, actor_id, action, table_name, record_id, patient_id, clinic_id, changed_fields, context')
      .order('occurred_at', { ascending: false }).limit(limit);
    if (patientId) q = q.eq('patient_id', patientId);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    return check(await q) as AuditEvent[];
  }

  // --- administration ----------------------------------------------------------
  async listStaff(clinicId?: string | null): Promise<StaffMember[]> {
    let q = this.sb.from('clinic_memberships')
      .select('id, user_id, clinic_id, role, is_active, granted_permissions, revoked_permissions, specialties, profile:profiles!clinic_memberships_user_id_fkey(full_name_en, full_name_ar, email, title, login_handle, code_issued_at, is_super_admin)')
      .order('created_at');
    if (clinicId) q = q.eq('clinic_id', clinicId);
    const rows = check(await q) as unknown as Array<Omit<StaffMember, 'membership_id'> & { id: string }>;
    return rows.map(({ id, ...r }) => ({ membership_id: id, ...r }));
  }

  async updateMembership(membershipId: string, patch: Parameters<DataService['updateMembership']>[1]) {
    check(await this.sb.from('clinic_memberships').update(patch).eq('id', membershipId));
  }

  async createStaffMember(input: Parameters<DataService['createStaffMember']>[0]) {
    // Runs server-side with the service role after re-checking the caller's admin rights.
    return this.invoke<{ user_id: string; code: string }>('staff-admin', { action: 'create', ...input });
  }

  async resetLoginCode(userId: string) {
    return (await this.invoke<{ code: string }>('staff-admin', { action: 'reset_code', user_id: userId })).code;
  }

  async exportAllData() {
    const out: Record<string, unknown[]> = {};
    for (const table of EXPORT_TABLES) {
      const rows: unknown[] = [];
      for (let from = 0; ; from += 1000) {
        const { data, error } = await this.sb.from(table).select('*').range(from, from + 999);
        if (error) throw new Error(`${table}: ${error.message}`);
        rows.push(...(data ?? []));
        if (!data || data.length < 1000) break;
      }
      out[table] = rows;
    }
    await this.sb.rpc('log_data_export', { p_context: { tables: EXPORT_TABLES.length } });
    return out;
  }

  // --- research ------------------------------------------------------------------
  async listResearchProjects() {
    return check(await this.sb.from('research_projects').select('*').order('created_at', { ascending: false })) as ResearchProject[];
  }

  // --- obstetrics ------------------------------------------------------------------
  async listObstetricWorklist(clinicId?: string | null) {
    let q = this.sb.from('obstetric_worklist').select('*').order('edd', { ascending: true, nullsFirst: false }).limit(500);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    return check(await q) as ObstetricWorklistRow[];
  }

  async getPregnancyDetail(pregnancyId: string) {
    const pregnancy = check(await this.sb.from('pregnancies').select('*').eq('id', pregnancyId).maybeSingle()) as Pregnancy | null;
    if (!pregnancy) return null;
    const [visits, delivery, fetal, biometry, postnatal, labour] = await Promise.all([
      this.sb.from('antenatal_visits')
        .select('*, encounter:encounters!antenatal_visits_encounter_id_fkey(id, status, provider_id, is_private, assessment, plan, chief_complaint, signed_by, signed_at)')
        .eq('pregnancy_id', pregnancyId).order('visit_date').order('created_at'),
      this.sb.from('deliveries').select('*').eq('pregnancy_id', pregnancyId).maybeSingle(),
      this.sb.from('fetal_assessments').select('*').eq('patient_id', pregnancy.patient_id).order('performed_at'),
      this.sb.from('fetal_biometry').select('*').eq('pregnancy_id', pregnancyId).order('ga_days'),
      this.sb.from('postnatal_visits').select('*, encounter:encounters!postnatal_visits_encounter_id_fkey(id, status, provider_id, is_private, assessment, plan, chief_complaint, signed_by, signed_at)').eq('pregnancy_id', pregnancyId).order('visit_date'),
      this.sb.from('labour_observations').select('*').eq('pregnancy_id', pregnancyId).order('observed_at'),
    ]);
    const del = check(delivery) as Delivery | null;
    const newborns = del
      ? check(await this.sb.from('newborns').select('*').eq('delivery_id', del.id).order('birth_order')) as Newborn[]
      : [];
    return {
      pregnancy,
      visits: check(visits) as AntenatalVisitRow[],
      delivery: del,
      newborns,
      fetal_assessments: (check(fetal) as FetalAssessment[]).filter((f) => !f.pregnancy_id || f.pregnancy_id === pregnancyId),
      biometry: check(biometry) as FetalBiometry[],
      postnatal_visits: check(postnatal) as PostnatalVisitRow[],
      labour: check(labour) as LabourObservation[],
    };
  }

  async createPregnancy(input: Parameters<DataService['createPregnancy']>[0]) {
    return check(await this.sb.from('pregnancies').insert(input).select('*').single()) as Pregnancy;
  }

  async updatePregnancy(id: string, patch: Parameters<DataService['updatePregnancy']>[1]) {
    return check(await this.sb.from('pregnancies').update(patch).eq('id', id).select('*').single()) as Pregnancy;
  }

  async recordAntenatalVisit(pregnancyId: string, visit: Parameters<DataService['recordAntenatalVisit']>[1], narrative: Parameters<DataService['recordAntenatalVisit']>[2]) {
    return check(await this.sb.rpc('record_antenatal_visit', {
      p_pregnancy_id: pregnancyId, p_visit: visit, p_encounter: narrative,
    })) as string;
  }

  async updateAntenatalVisit(visitId: string, encounterId: string, visit: Parameters<DataService['updateAntenatalVisit']>[2], narrative: Parameters<DataService['updateAntenatalVisit']>[3]) {
    const { is_private: _p, clinic_id: _c, ...text } = narrative;
    check(await this.sb.from('encounters').update(text).eq('id', encounterId));
    check(await this.sb.from('antenatal_visits').update(visit).eq('id', visitId));
  }

  async signEncounter(encounterId: string) {
    check(await this.sb.from('encounters').update({ status: 'signed' }).eq('id', encounterId));
  }

  async recordDelivery(pregnancyId: string, delivery: Parameters<DataService['recordDelivery']>[1], newborns: Parameters<DataService['recordDelivery']>[2]) {
    return check(await this.sb.rpc('record_delivery', {
      p_pregnancy_id: pregnancyId, p_delivery: delivery, p_newborns: newborns,
    })) as string;
  }

  async recordFetalScan(pregnancyId: string, scan: Parameters<DataService['recordFetalScan']>[1], fetuses: Parameters<DataService['recordFetalScan']>[2]) {
    return check(await this.sb.rpc('record_fetal_scan', { p_pregnancy_id: pregnancyId, p_scan: scan, p_fetuses: fetuses })) as string;
  }

  async recordPostnatalVisit(deliveryId: string, visit: Parameters<DataService['recordPostnatalVisit']>[1], narrative: Parameters<DataService['recordPostnatalVisit']>[2]) {
    return check(await this.sb.rpc('record_postnatal_visit', { p_delivery_id: deliveryId, p_visit: visit, p_encounter: narrative })) as string;
  }

  async addLabourObservation(pregnancyId: string, obs: Parameters<DataService['addLabourObservation']>[1]) {
    const preg = check(await this.sb.from('pregnancies').select('patient_id, clinic_id').eq('id', pregnancyId).single()) as { patient_id: string; clinic_id: string };
    check(await this.sb.from('labour_observations').insert({ ...obs, pregnancy_id: pregnancyId, patient_id: preg.patient_id, clinic_id: obs.clinic_id || preg.clinic_id }));
  }

  async markLabourObservationError(id: string) {
    check(await this.sb.from('labour_observations').update({ entered_in_error: true }).eq('id', id));
  }

  // --- gynecology -------------------------------------------------------------------
  private async patientClinic(patientId: string, override?: string | null) {
    if (override) return override;
    const p = check(await this.sb.from('patients').select('clinic_id').eq('id', patientId).single()) as { clinic_id: string };
    return p.clinic_id;
  }

  async listGynWorklist(clinicId?: string | null) {
    let q = this.sb.from('gyn_worklist').select('*').limit(500);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    return check(await q) as GynWorklistRow[];
  }

  async getGynDetail(patientId: string) {
    const [profile, visits, us, scr, colpo, proc, labs, mrs, iciq, pmb, pmbFu] = await Promise.all([
      this.sb.from('gyn_profiles').select('*').eq('patient_id', patientId).maybeSingle(),
      this.sb.from('gyn_visits').select('*, encounter:encounters!gyn_visits_encounter_id_fkey(id, status, provider_id, is_private, assessment, plan, chief_complaint, signed_by, signed_at)')
        .eq('patient_id', patientId).order('visit_date'),
      this.sb.from('gyn_ultrasounds').select('*').eq('patient_id', patientId).order('performed_at'),
      this.sb.from('cervical_screenings').select('*').eq('patient_id', patientId).order('sample_date'),
      this.sb.from('colposcopies').select('*').eq('patient_id', patientId).order('performed_at'),
      this.sb.from('gyn_procedures').select('*').eq('patient_id', patientId).order('performed_at'),
      this.sb.from('lab_results').select('*').eq('patient_id', patientId).order('collected_at'),
      this.sb.from('menopause_assessments').select('*').eq('patient_id', patientId).order('assessed_at'),
      this.sb.from('urogyn_assessments').select('*').eq('patient_id', patientId).order('assessed_at'),
      this.sb.from('pmb_cards').select('*').eq('patient_id', patientId).order('card_date'),
      this.sb.from('pmb_followups').select('*').eq('patient_id', patientId).order('visit_date'),
    ]);
    return {
      profile: check(profile) as GynProfile | null,
      visits: check(visits) as GynVisitRow[],
      ultrasounds: check(us) as GynUltrasound[],
      screenings: check(scr) as CervicalScreening[],
      colposcopies: check(colpo) as Colposcopy[],
      procedures: check(proc) as GynProcedure[],
      labs: check(labs) as LabResult[],
      menopause_assessments: check(mrs) as MenopauseAssessment[],
      urogyn_assessments: check(iciq) as UrogynAssessment[],
      pmb_cards: check(pmb) as PmbCard[],
      pmb_followups: check(pmbFu) as PmbFollowup[],
    };
  }

  async saveGynProfile(patientId: string, profile: Parameters<DataService['saveGynProfile']>[1]) {
    check(await this.sb.from('gyn_profiles').upsert({ ...profile, patient_id: patientId }, { onConflict: 'patient_id' }));
  }

  async recordGynVisit(patientId: string, visit: Parameters<DataService['recordGynVisit']>[1], narrative: Parameters<DataService['recordGynVisit']>[2]) {
    return check(await this.sb.rpc('record_gyn_visit', { p_patient_id: patientId, p_visit: visit, p_encounter: narrative })) as string;
  }

  async updateGynVisit(visitId: string, encounterId: string, visit: Parameters<DataService['updateGynVisit']>[2], narrative: Parameters<DataService['updateGynVisit']>[3]) {
    const { is_private: _p, clinic_id: _c, ...text } = narrative;
    check(await this.sb.from('encounters').update(text).eq('id', encounterId));
    check(await this.sb.from('gyn_visits').update(visit).eq('id', visitId));
  }

  async recordGynUltrasound(patientId: string, us: Parameters<DataService['recordGynUltrasound']>[1]) {
    check(await this.sb.from('gyn_ultrasounds').insert({ ...us, patient_id: patientId, clinic_id: await this.patientClinic(patientId, us.clinic_id) }));
  }

  async recordScreening(patientId: string, s: Parameters<DataService['recordScreening']>[1]) {
    check(await this.sb.from('cervical_screenings').insert({ ...s, patient_id: patientId, clinic_id: await this.patientClinic(patientId, s.clinic_id) }));
  }

  async updateScreening(id: string, patch: Partial<CervicalScreening>) {
    check(await this.sb.from('cervical_screenings').update(patch).eq('id', id));
  }

  async recordColposcopy(patientId: string, c: Parameters<DataService['recordColposcopy']>[1]) {
    check(await this.sb.from('colposcopies').insert({ ...c, patient_id: patientId, clinic_id: await this.patientClinic(patientId, c.clinic_id) }));
  }

  async updateColposcopy(id: string, patch: Partial<Colposcopy>) {
    check(await this.sb.from('colposcopies').update(patch).eq('id', id));
  }

  async recordGynProcedure(patientId: string, p: Parameters<DataService['recordGynProcedure']>[1]) {
    check(await this.sb.from('gyn_procedures').insert({ ...p, patient_id: patientId, clinic_id: await this.patientClinic(patientId, p.clinic_id) }));
  }

  async updateGynProcedure(id: string, patch: Partial<GynProcedure>) {
    check(await this.sb.from('gyn_procedures').update(patch).eq('id', id));
  }

  async recordLabResults(patientId: string, results: Parameters<DataService['recordLabResults']>[1]) {
    const clinic_id = await this.patientClinic(patientId);
    check(await this.sb.from('lab_results').insert(results.map((r) => ({ ...r, patient_id: patientId, clinic_id }))));
  }

  async recordMenopauseAssessment(patientId: string, a: Parameters<DataService['recordMenopauseAssessment']>[1]) {
    check(await this.sb.from('menopause_assessments').insert({ ...a, patient_id: patientId, clinic_id: await this.patientClinic(patientId) }));
  }

  // --- clinical summary -----------------------------------------------------------
  async getPatientSummary(patientId: string): Promise<PatientSummary> {
    const [a, p, m] = await Promise.all([
      this.sb.from('patient_allergies').select('*').eq('patient_id', patientId).neq('status', 'entered_in_error').order('created_at'),
      this.sb.from('patient_problems').select('*').eq('patient_id', patientId).neq('status', 'entered_in_error').order('created_at'),
      this.sb.from('patient_medications').select('*').eq('patient_id', patientId).neq('status', 'entered_in_error').order('created_at'),
    ]);
    return { allergies: check(a), problems: check(p), medications: check(m) } as PatientSummary;
  }

  async setNoKnownAllergies(patientId: string, value: boolean) {
    check(await this.sb.from('patients').update({ no_known_allergies: value }).eq('id', patientId));
  }

  async addAllergy(patientId: string, a: Parameters<DataService['addAllergy']>[1], clinicId?: string | null) {
    check(await this.sb.from('patient_allergies').insert({ ...a, patient_id: patientId, clinic_id: await this.patientClinic(patientId, clinicId) }));
  }

  async updateAllergy(id: string, patch: Parameters<DataService['updateAllergy']>[1]) {
    check(await this.sb.from('patient_allergies').update(patch).eq('id', id));
  }

  async addProblem(patientId: string, pr: Parameters<DataService['addProblem']>[1], clinicId?: string | null) {
    check(await this.sb.from('patient_problems').insert({ ...pr, patient_id: patientId, clinic_id: await this.patientClinic(patientId, clinicId) }));
  }

  async updateProblem(id: string, patch: Parameters<DataService['updateProblem']>[1]) {
    check(await this.sb.from('patient_problems').update(patch).eq('id', id));
  }

  async addMedication(patientId: string, m: Parameters<DataService['addMedication']>[1], clinicId?: string | null) {
    check(await this.sb.from('patient_medications').insert({ ...m, patient_id: patientId, clinic_id: await this.patientClinic(patientId, clinicId) }));
  }

  async updateMedication(id: string, patch: Parameters<DataService['updateMedication']>[1]) {
    check(await this.sb.from('patient_medications').update(patch).eq('id', id));
  }

  // --- staff tasks & quick phrases ---------------------------------------------------
  async listTasks({ clinicId, status = 'open', assignedTo, patientId }: TaskQuery): Promise<TaskRow[]> {
    let q = this.sb.from('clinic_tasks')
      .select('*, patient:patients(id, mrn, first_name_en, last_name_en, first_name_ar, last_name_ar)')
      .order('due_date', { ascending: true, nullsFirst: false }).order('created_at', { ascending: false }).limit(500);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    if (status !== 'all') q = q.eq('status', status);
    if (assignedTo) q = q.eq('assigned_to', assignedTo);
    if (patientId) q = q.eq('patient_id', patientId);
    return check(await q) as TaskRow[];
  }

  async createTask(task: TaskInput) {
    check(await this.sb.from('clinic_tasks').insert(task));
  }

  async updateTask(id: string, patch: Parameters<DataService['updateTask']>[1]) {
    check(await this.sb.from('clinic_tasks').update(patch).eq('id', id));
  }

  async listClinicMembers(clinicId: string) {
    const rows = check(await this.sb.from('clinic_memberships').select('user_id').eq('clinic_id', clinicId).eq('is_active', true)) as Array<{ user_id: string }>;
    return rows.map((r) => r.user_id);
  }

  async listQuickPhrases() {
    return check(await this.sb.from('quick_phrases').select('id, field, phrase, created_at').order('created_at')) as QuickPhrase[];
  }

  async addQuickPhrase(field: PhraseField, phrase: string) {
    check(await this.sb.from('quick_phrases').insert({ field, phrase }));
  }

  async deleteQuickPhrase(id: string) {
    check(await this.sb.from('quick_phrases').delete().eq('id', id));
  }

  async listPmbWorklist(clinicId?: string | null) {
    let q = this.sb.from('pmb_cards')
      .select('*, patient:patients!inner(id, mrn, first_name_en, last_name_en, first_name_ar, last_name_ar, date_of_birth, clinic_id, deleted_at)')
      .is('patient.deleted_at', null).order('card_date', { ascending: false }).limit(500);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    const cards = check(await q) as Array<PmbCard & { patient: PmbWorklistRow['patient'] }>;
    const latest = new Map<string, (typeof cards)[number]>();
    for (const c of cards) if (!latest.has(c.patient_id)) latest.set(c.patient_id, c);
    const ids = [...latest.values()].map((c) => c.id);
    const fu = ids.length ? check(await this.sb.from('pmb_followups').select('*').in('card_id', ids).order('visit_date')) as PmbFollowup[] : [];
    return [...latest.values()].map(({ patient, ...card }) => ({ card, patient, followups: fu.filter((f) => f.card_id === card.id) }));
  }

  async savePmbCard(patientId: string, card: Parameters<DataService['savePmbCard']>[1], cardId?: string) {
    if (cardId) { check(await this.sb.from('pmb_cards').update(card).eq('id', cardId)); return cardId; }
    const row = check(await this.sb.from('pmb_cards').insert({ ...card, patient_id: patientId, clinic_id: await this.patientClinic(patientId) })
      .select('id').single()) as { id: string };
    return row.id;
  }

  async recordPmbFollowup(cardId: string, f: Parameters<DataService['recordPmbFollowup']>[1], followupId?: string) {
    if (followupId) { check(await this.sb.from('pmb_followups').update(f).eq('id', followupId)); return; }
    const c = check(await this.sb.from('pmb_cards').select('patient_id, clinic_id').eq('id', cardId).single()) as { patient_id: string; clinic_id: string };
    check(await this.sb.from('pmb_followups').insert({ ...f, card_id: cardId, patient_id: c.patient_id, clinic_id: c.clinic_id }));
  }

  async recordUrogynAssessment(patientId: string, a: Parameters<DataService['recordUrogynAssessment']>[1]) {
    check(await this.sb.from('urogyn_assessments').insert({ ...a, patient_id: patientId, clinic_id: await this.patientClinic(patientId) }));
  }

  // --- infertility -----------------------------------------------------------------
  private async cycleRef(cycleId: string) {
    return check(await this.sb.from('fertility_cycles').select('patient_id, clinic_id').eq('id', cycleId).single()) as { patient_id: string; clinic_id: string };
  }

  async listFertilityWorklist(clinicId?: string | null) {
    let q = this.sb.from('fertility_worklist').select('*').limit(500);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    return check(await q) as FertilityWorklistRow[];
  }

  async listCryoInventory(clinicId?: string | null) {
    let q = this.sb.from('cryo_inventory').select('*').order('frozen_at').limit(2000);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    return check(await q) as CryoRow[];
  }

  async getFertilityDetail(patientId: string) {
    const [profile, semen, cycles, mon, emb, tr, labs] = await Promise.all([
      this.sb.from('fertility_profiles').select('*').eq('patient_id', patientId).maybeSingle(),
      this.sb.from('semen_analyses').select('*').eq('patient_id', patientId).order('collected_at'),
      this.sb.from('fertility_cycles').select('*').eq('patient_id', patientId).order('start_date'),
      this.sb.from('stimulation_monitoring').select('*').eq('patient_id', patientId).order('monitored_on'),
      this.sb.from('embryos').select('*').eq('patient_id', patientId).order('embryo_no'),
      this.sb.from('embryo_transfers').select('*').eq('patient_id', patientId).order('transfer_on'),
      this.sb.from('lab_results').select('*').eq('patient_id', patientId).order('collected_at'),
    ]);
    return {
      profile: check(profile) as FertilityProfile | null, semen: check(semen) as SemenAnalysis[], cycles: check(cycles) as FC[],
      monitoring: check(mon) as StimulationMonitoring[], embryos: check(emb) as Embryo[], transfers: check(tr) as EmbryoTransfer[],
      labs: check(labs) as LabResult[],
    };
  }

  async saveFertilityProfile(patientId: string, p: Parameters<DataService['saveFertilityProfile']>[1]) {
    check(await this.sb.from('fertility_profiles').upsert({ ...p, patient_id: patientId }, { onConflict: 'patient_id' }));
  }

  async recordSemenAnalysis(patientId: string, s: Parameters<DataService['recordSemenAnalysis']>[1]) {
    check(await this.sb.from('semen_analyses').insert({ ...s, patient_id: patientId, clinic_id: await this.patientClinic(patientId) }));
  }

  async createFertilityCycle(patientId: string, c: Parameters<DataService['createFertilityCycle']>[1]) {
    return check(await this.sb.from('fertility_cycles').insert({ ...c, patient_id: patientId, clinic_id: await this.patientClinic(patientId, c.clinic_id) })
      .select('*').single()) as FC;
  }

  async updateFertilityCycle(cycleId: string, patch: Partial<FC>) {
    check(await this.sb.from('fertility_cycles').update(patch).eq('id', cycleId));
  }

  async recordMonitoring(cycleId: string, m: Parameters<DataService['recordMonitoring']>[1]) {
    const ref = await this.cycleRef(cycleId);
    check(await this.sb.from('stimulation_monitoring').insert({ ...m, cycle_id: cycleId, ...ref }));
  }

  async saveEmbryo(cycleId: string, e: Parameters<DataService['saveEmbryo']>[1], embryoId?: string) {
    if (embryoId) { check(await this.sb.from('embryos').update(e).eq('id', embryoId)); return; }
    const ref = await this.cycleRef(cycleId);
    check(await this.sb.from('embryos').insert({ ...e, cycle_id: cycleId, ...ref }));
  }

  async recordTransfer(cycleId: string, t: Parameters<DataService['recordTransfer']>[1]) {
    const ref = await this.cycleRef(cycleId);
    check(await this.sb.from('embryo_transfers').insert({ ...t, cycle_id: cycleId, ...ref }));
  }

  async updateTransfer(transferId: string, patch: Partial<EmbryoTransfer>) {
    check(await this.sb.from('embryo_transfers').update(patch).eq('id', transferId));
  }

  // --- fetal medicine --------------------------------------------------------------
  async listFmWorklist(clinicId?: string | null) {
    let q = this.sb.from('fm_worklist').select('*').limit(500);
    if (clinicId) q = q.eq('clinic_id', clinicId);
    return check(await q) as FmWorklistRow[];
  }

  async getFetalMedicineDetail(pregnancyId: string): Promise<FetalMedicineDetail | null> {
    const pregnancy = check(await this.sb.from('pregnancies').select('*').eq('id', pregnancyId).maybeSingle()) as Pregnancy | null;
    if (!pregnancy) return null;
    const [scans, biometry, ft, an, dp, cf, pr] = await Promise.all([
      this.sb.from('fetal_assessments').select('*').eq('pregnancy_id', pregnancyId).order('performed_at'),
      this.sb.from('fetal_biometry').select('*').eq('pregnancy_id', pregnancyId).order('ga_days'),
      this.sb.from('fm_first_trimester').select('*').eq('pregnancy_id', pregnancyId).order('ga_days').order('fetus_label'),
      this.sb.from('fm_anomaly_scans').select('*').eq('pregnancy_id', pregnancyId).order('ga_days').order('fetus_label'),
      this.sb.from('fm_dopplers').select('*').eq('pregnancy_id', pregnancyId).order('ga_days').order('fetus_label'),
      this.sb.from('fm_cfdna').select('*').eq('pregnancy_id', pregnancyId).order('sampled_on'),
      this.sb.from('fm_procedures').select('*').eq('pregnancy_id', pregnancyId).order('performed_on'),
    ]);
    return {
      pregnancy, scans: check(scans) as FetalAssessment[], biometry: check(biometry) as FetalBiometry[],
      firstTrimester: check(ft) as FmFirstTrimester[], anomaly: check(an) as FmAnomalyScan[], doppler: check(dp) as FmDoppler[],
      cfdna: check(cf) as FmCfdna[], procedures: check(pr) as FmProcedure[],
    };
  }

  async recordFmScan(pregnancyId: string, type: Parameters<DataService['recordFmScan']>[1], scan: Parameters<DataService['recordFmScan']>[2], fetuses: Parameters<DataService['recordFmScan']>[3]) {
    return check(await this.sb.rpc('record_fm_scan', { p_pregnancy_id: pregnancyId, p_type: type, p_scan: scan, p_fetuses: fetuses })) as string;
  }

  private async pregnancyRef(pregnancyId: string) {
    return check(await this.sb.from('pregnancies').select('patient_id, clinic_id').eq('id', pregnancyId).single()) as { patient_id: string; clinic_id: string };
  }

  async recordCfdna(pregnancyId: string, c: Parameters<DataService['recordCfdna']>[1]) {
    const g = await this.pregnancyRef(pregnancyId);
    check(await this.sb.from('fm_cfdna').insert({ ...c, pregnancy_id: pregnancyId, patient_id: g.patient_id, clinic_id: g.clinic_id }));
  }

  async updateCfdna(id: string, patch: Partial<FmCfdna>) {
    check(await this.sb.from('fm_cfdna').update(patch).eq('id', id));
  }

  async recordFmProcedure(pregnancyId: string, p: Parameters<DataService['recordFmProcedure']>[1]) {
    const g = await this.pregnancyRef(pregnancyId);
    check(await this.sb.from('fm_procedures').insert({ ...p, pregnancy_id: pregnancyId, patient_id: g.patient_id, clinic_id: g.clinic_id }));
  }

  async updateFmProcedure(id: string, patch: Partial<FmProcedure>) {
    check(await this.sb.from('fm_procedures').update(patch).eq('id', id));
  }
}
