import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { clsx } from 'clsx';
import { Sunset } from 'lucide-react';
import { api } from '@/data';
import { useAuth } from '@/auth/AuthProvider';
import { Badge, EmptyState, PageHeader, Spinner } from '@/components/ui';
import type { PmbWorklistRow } from '@/data/types';
import { pmbAlerts } from '@/clinical/postmenopause';
import { ageInYears, todayIso } from '@/clinical/obstetrics';
import { formatDate, patientName } from '@/lib/format';
import { useLang } from '@/lib/queries';
import { AlertCountBadge } from '@/modules/obstetrics/AlertList';

type Filter = 'all' | 'bleeding' | 'thick' | 'due';
const rank = { critical: 0, warning: 1, info: 2 } as const;

function enrich(r: PmbWorklistRow, today: string) {
  const last = r.followups.at(-1);
  const et = [...r.followups].reverse().find((f) => f.endometrium_mm != null)?.endometrium_mm ?? r.card.tvs_endometrium_mm;
  const bleeding = last ? last.bleeding_status : r.card.bleeding_history ? 'bleeding' : null;
  const alerts = pmbAlerts(r.card, r.followups, today);
  const worst = alerts.reduce((w, a) => Math.min(w, rank[a.severity]), 3);
  return { ...r, last, et, bleeding, next: last?.next_visit ?? null, alerts, worst, due: !!last?.next_visit && last.next_visit < today };
}

export function PostMenopausePage() {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const { activeClinicId, user } = useAuth();
  const [filter, setFilter] = useState<Filter>('all');
  const q = useQuery({ queryKey: ['pmb-worklist', user?.id, activeClinicId], queryFn: () => api.listPmbWorklist(activeClinicId) });
  const today = todayIso();
  const rows = useMemo(() => (q.data ?? []).map((r) => enrich(r, today)).sort((a, b) => a.worst - b.worst || (a.next ?? '9').localeCompare(b.next ?? '9')), [q.data, today]);
  const shown = rows.filter((r) => filter === 'all' || (filter === 'bleeding' && r.bleeding && r.bleeding !== 'none')
    || (filter === 'thick' && r.et != null && r.et > 4) || (filter === 'due' && r.due));
  const href = (r: PmbWorklistRow) => `/patients/${r.patient.id}?tab=postmenopause`;

  return (
    <div className="space-y-5">
      <PageHeader title={t('pmbList.title')} subtitle={t('pmbList.subtitle')} icon={<Badge tone="amber"><Sunset className="h-6 w-6" /></Badge>} />
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
        {(['all', 'bleeding', 'thick', 'due'] as const).map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={clsx('shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-inset transition',
              filter === f ? 'bg-brand-700 text-white ring-brand-700' : 'bg-white text-slate-600 ring-slate-200 hover:bg-slate-50')}>
            {t(`pmbList.filters.${f}`)}
          </button>
        ))}
      </div>
      <div className="card overflow-hidden">
        {q.isLoading ? <Spinner /> : !shown.length ? <EmptyState icon={<Sunset className="h-10 w-10" />} title={t('pmbList.none')} /> : (
          <>
            <ul className="divide-y divide-slate-100 md:hidden">
              {shown.map((r) => (
                <li key={r.card.id}>
                  <Link to={href(r)} className="block px-4 py-3 hover:bg-slate-50">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-slate-800">{patientName(r.patient, lang)}</p>
                      <AlertCountBadge alerts={r.alerts} />
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      <span className="ltr-num">{r.patient.mrn}</span> · {t('patients.years', { count: ageInYears(r.patient.date_of_birth) })}
                      {r.et != null && <> · <span className="ltr-num">ET {r.et} mm</span></>}
                      {r.next && <> · {t('pmbList.cols.next')}: {formatDate(r.next, lang)}</>}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="relative hidden overflow-x-auto md:block">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50"><tr>
                  {(['patient', 'card', 'et', 'bleeding', 'next', 'alerts'] as const).map((c) => <th key={c} className="table-th">{t(`pmbList.cols.${c}`)}</th>)}
                </tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {shown.map((r) => (
                    <tr key={r.card.id} className="cursor-pointer hover:bg-slate-50" onClick={() => navigate(href(r))}>
                      <td className="table-td">
                        <Link to={href(r)} onClick={(e) => e.stopPropagation()} className="font-medium text-slate-900 hover:text-brand-700">{patientName(r.patient, lang)}</Link>
                        <p className="ltr-num text-xs text-slate-500">{r.patient.mrn} · {ageInYears(r.patient.date_of_birth)}</p>
                      </td>
                      <td className="table-td whitespace-nowrap">{formatDate(r.card.card_date, lang)}</td>
                      <td className="table-td ltr-num">{r.et != null ? <span className={r.et > 4 ? 'font-semibold text-red-700' : ''}>{r.et} mm</span> : '—'}</td>
                      <td className="table-td">{r.bleeding ? <Badge tone={r.bleeding === 'none' ? 'green' : 'amber'}>{t(`gyn.pmbBleedingV.${r.bleeding}`)}</Badge> : '—'}</td>
                      <td className="table-td whitespace-nowrap"><span className={r.due ? 'font-semibold text-red-700' : ''}>{formatDate(r.next, lang)}</span></td>
                      <td className="table-td"><AlertCountBadge alerts={r.alerts} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
