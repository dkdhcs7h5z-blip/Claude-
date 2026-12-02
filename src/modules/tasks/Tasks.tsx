import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ClipboardList, Plus, RotateCcw, XCircle } from 'lucide-react';
import { api } from '@/data';
import { useAuth } from '@/auth/AuthProvider';
import { Alert, Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select, Spinner, Tabs, Textarea } from '@/components/ui';
import type { Patient, TaskQuery, TaskRow, TaskStatus } from '@/data/types';
import { todayIso } from '@/clinical/obstetrics';
import { clinicName, formatDate, patientName, profileName } from '@/lib/format';
import { useClinics, useLang, useProfiles } from '@/lib/queries';

function useTaskActions() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TaskStatus }) => api.updateTask(id, { status }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['tasks'] }),
  });
}

function TaskList({ rows, showPatient }: { rows: TaskRow[]; showPatient: boolean }) {
  const { t } = useTranslation();
  const lang = useLang();
  const { byId } = useProfiles();
  const act = useTaskActions();
  const today = todayIso();
  if (!rows.length) return <EmptyState icon={<ClipboardList className="h-10 w-10" />} title={t('cs.tasks.none')} />;
  return (
    <ul className="divide-y divide-slate-100">
      {act.error && <li className="py-2"><Alert tone="error">{(act.error as Error).message}</Alert></li>}
      {rows.map((r) => {
        const overdue = r.status === 'open' && r.due_date && r.due_date < today;
        return (
          <li key={r.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className={`font-medium ${r.status === 'done' ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                {r.priority === 'urgent' && <Badge tone="red">{t('cs.tasks.priorityV.urgent')}</Badge>} {r.title}
              </p>
              {r.details && <p className="mt-0.5 whitespace-pre-line text-sm text-slate-600">{r.details}</p>}
              <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-slate-500">
                {showPatient && r.patient && (
                  <Link to={`/patients/${r.patient.id}`} className="font-medium text-brand-700 hover:underline">
                    {patientName(r.patient as Patient, lang)} · <span className="ltr-num">{r.patient.mrn}</span>
                  </Link>
                )}
                <span>{t('cs.tasks.assignTo')}: {r.assigned_to ? profileName(byId.get(r.assigned_to), lang) : t('cs.tasks.nobody')}</span>
                {r.due_date && (
                  <span className={overdue ? 'font-semibold text-red-700' : r.due_date === today ? 'font-semibold text-amber-700' : ''}>
                    {t('cs.tasks.due')}: {formatDate(r.due_date, lang)}{overdue ? ` · ${t('cs.tasks.overdue')}` : r.due_date === today ? ` · ${t('cs.tasks.dueToday')}` : ''}
                  </span>
                )}
                <span>{t('cs.tasks.createdBy', { name: profileName(byId.get(r.created_by ?? ''), lang) })}</span>
                {r.status === 'done' && r.completed_by && <span>{t('cs.tasks.completedBy', { name: profileName(byId.get(r.completed_by), lang) })}</span>}
                {r.status === 'cancelled' && <Badge tone="slate">{t('cs.tasks.statusV.cancelled')}</Badge>}
              </p>
            </div>
            <div className="flex shrink-0 gap-1">
              {r.status === 'open' ? (
                <>
                  <Button size="sm" icon={<CheckCircle2 className="h-3.5 w-3.5" />} loading={act.isPending && act.variables?.id === r.id}
                    onClick={() => act.mutate({ id: r.id, status: 'done' })}>{t('cs.tasks.complete')}</Button>
                  <Button size="sm" variant="ghost" icon={<XCircle className="h-3.5 w-3.5" />} aria-label={t('cs.tasks.cancel')} title={t('cs.tasks.cancel')}
                    onClick={() => act.mutate({ id: r.id, status: 'cancelled' })} />
                </>
              ) : (
                <Button size="sm" variant="ghost" icon={<RotateCcw className="h-3.5 w-3.5" />} onClick={() => act.mutate({ id: r.id, status: 'open' })}>{t('cs.tasks.reopen')}</Button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function TaskModal({ onClose, patient }: { onClose: () => void; patient?: Pick<Patient, 'id' | 'clinic_id'> | null }) {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const { access, activeClinicId, user } = useAuth();
  const clinics = useClinics();
  const { byId } = useProfiles();
  const myClinics = access?.is_super_admin ? (clinics.data ?? []).map((c) => c.id) : (access?.memberships ?? []).map((m) => m.clinic_id);
  const initialClinic = patient && myClinics.includes(patient.clinic_id) ? patient.clinic_id : activeClinicId ?? myClinics[0] ?? '';
  const [f, setF] = useState({ clinic: initialClinic, title: '', details: '', assignee: user?.id ?? '', due: '', priority: 'routine' as 'routine' | 'urgent' });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));
  const members = useQuery({ queryKey: ['clinic-members', f.clinic], queryFn: () => api.listClinicMembers(f.clinic), enabled: !!f.clinic });
  const save = useMutation({
    mutationFn: () => {
      if (!f.title.trim()) throw new Error(t('cs.tasks.taskTitle'));
      return api.createTask({ clinic_id: f.clinic, patient_id: patient?.id ?? null, title: f.title.trim(), details: f.details.trim() || null,
        assigned_to: f.assignee || null, due_date: f.due || null, priority: f.priority });
    },
    onSuccess: () => { void qc.invalidateQueries({ queryKey: ['tasks'] }); onClose(); },
  });
  return (
    <Modal open onClose={onClose} title={t('cs.tasks.new')}
      footer={<>
        <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
        <Button loading={save.isPending} onClick={() => save.mutate()}>{t('common.save')}</Button>
      </>}>
      {save.error && <Alert tone="error">{(save.error as Error).message}</Alert>}
      <Field label={t('cs.tasks.taskTitle')} required><Input value={f.title} onChange={(e) => set('title', e.target.value)} /></Field>
      <Field label={t('cs.tasks.details')}><Textarea rows={2} value={f.details} onChange={(e) => set('details', e.target.value)} /></Field>
      <div className="grid gap-3 sm:grid-cols-2">
        {myClinics.length > 1 && !patient && (
          <Field label={t('cs.tasks.clinic')}>
            <Select value={f.clinic} onChange={(e) => setF((x) => ({ ...x, clinic: e.target.value, assignee: '' }))}>
              {myClinics.map((id) => <option key={id} value={id}>{clinicName(clinics.data?.find((c) => c.id === id), lang)}</option>)}
            </Select>
          </Field>
        )}
        <Field label={t('cs.tasks.assignTo')}>
          <Select value={f.assignee} onChange={(e) => set('assignee', e.target.value)}>
            <option value="">{t('cs.tasks.nobody')}</option>
            {(members.data ?? []).map((id) => <option key={id} value={id}>{profileName(byId.get(id), lang)}</option>)}
          </Select>
        </Field>
        <Field label={t('cs.tasks.due')}><Input type="date" dir="ltr" value={f.due} onChange={(e) => set('due', e.target.value)} /></Field>
        <Field label={t('cs.tasks.priority')}>
          <Select value={f.priority} onChange={(e) => set('priority', e.target.value as 'routine' | 'urgent')}>
            <option value="routine">{t('cs.tasks.priorityV.routine')}</option>
            <option value="urgent">{t('cs.tasks.priorityV.urgent')}</option>
          </Select>
        </Field>
      </div>
    </Modal>
  );
}

export function TasksPage() {
  const { t } = useTranslation();
  const { user, activeClinicId } = useAuth();
  const [who, setWho] = useState<'mine' | 'all'>('mine');
  const [status, setStatus] = useState<TaskQuery['status']>('open');
  const [creating, setCreating] = useState(false);
  const query: TaskQuery = { clinicId: activeClinicId, status, assignedTo: who === 'mine' ? user?.id ?? null : null };
  const q = useQuery({ queryKey: ['tasks', query], queryFn: () => api.listTasks(query), enabled: !!user });
  return (
    <div className="space-y-5">
      <PageHeader title={t('cs.tasks.title')} subtitle={t('cs.tasks.help')} icon={<ClipboardList className="h-6 w-6" />}
        actions={<Button icon={<Plus className="h-4 w-4" />} onClick={() => setCreating(true)}>{t('cs.tasks.new')}</Button>} />
      <div className="flex flex-wrap items-center gap-3">
        <Tabs tabs={[{ id: 'mine', label: t('cs.tasks.mine') }, { id: 'all', label: t('cs.tasks.all') }]} value={who} onChange={setWho} />
        <Select className="w-auto" value={status} onChange={(e) => setStatus(e.target.value as TaskQuery['status'])} aria-label={t('common.status')}>
          <option value="open">{t('cs.tasks.open')}</option>
          <option value="done">{t('cs.tasks.done')}</option>
          <option value="all">{t('cs.tasks.any')}</option>
        </Select>
      </div>
      <Card bodyClassName="py-1">{q.isLoading ? <Spinner /> : <TaskList rows={q.data ?? []} showPatient />}</Card>
      {creating && <TaskModal onClose={() => setCreating(false)} />}
    </div>
  );
}

/** Open tasks about one patient, on the patient file. */
export function PatientTasksCard({ patient }: { patient: Pick<Patient, 'id' | 'clinic_id'> }) {
  const { t } = useTranslation();
  const [creating, setCreating] = useState(false);
  const query: TaskQuery = { patientId: patient.id, status: 'open' };
  const q = useQuery({ queryKey: ['tasks', query], queryFn: () => api.listTasks(query) });
  return (
    <Card title={t('cs.tasks.forPatient')} bodyClassName="py-1"
      actions={<Button size="sm" variant="secondary" icon={<Plus className="h-3.5 w-3.5" />} onClick={() => setCreating(true)}>{t('cs.tasks.new')}</Button>}>
      {q.isLoading ? <Spinner /> : <TaskList rows={q.data ?? []} showPatient={false} />}
      {creating && <TaskModal patient={patient} onClose={() => setCreating(false)} />}
    </Card>
  );
}
