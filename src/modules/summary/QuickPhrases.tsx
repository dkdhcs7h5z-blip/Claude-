import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { BookmarkPlus, MessageSquareText, Trash2 } from 'lucide-react';
import { api } from '@/data';
import { useAuth } from '@/auth/AuthProvider';
import { Alert, Button, Card, Field, Select, Textarea } from '@/components/ui';
import type { PhraseField } from '@/data/types';

const FIELDS: PhraseField[] = ['any', 'complaint', 'assessment', 'plan'];

function usePhrases() {
  const { user } = useAuth();
  return useQuery({ queryKey: ['phrases', user?.id], queryFn: () => api.listQuickPhrases(), enabled: !!user, staleTime: 60_000 });
}

/** Textarea with the clinician's own quick phrases: tap a phrase to append it, or save the current text as one. */
export function PhraseTextarea({ field, value, onChange, rows = 2, placeholder, id }: {
  field: Exclude<PhraseField, 'any'>; value: string; onChange: (v: string) => void; rows?: number; placeholder?: string; id?: string;
}) {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const phrases = usePhrases();
  const [open, setOpen] = useState(false);
  const list = (phrases.data ?? []).filter((p) => p.field === field || p.field === 'any');
  const save = useMutation({
    mutationFn: () => api.addQuickPhrase(field, value.trim()),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['phrases'] }),
  });
  const insert = (text: string) => onChange(value.trim() ? `${value.trimEnd()}${/[.،,;]$/.test(value.trimEnd()) ? ' ' : '. '}${text}` : text);
  return (
    <div>
      <Textarea id={id} rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setOpen((x) => !x)} aria-expanded={open}
          className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-800">
          <MessageSquareText className="h-3.5 w-3.5" />{t('cs.phrases.button')}{list.length ? ` (${list.length})` : ''}
        </button>
        {value.trim() && !list.some((p) => p.phrase === value.trim()) && (
          <button type="button" onClick={() => save.mutate()} disabled={save.isPending || save.isSuccess}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-brand-700 disabled:opacity-60">
            <BookmarkPlus className="h-3.5 w-3.5" />{save.isSuccess ? t('cs.phrases.saved') : t('cs.phrases.saveCurrent')}
          </button>
        )}
      </div>
      {open && (
        <div className="mt-1.5 flex flex-wrap gap-1.5 rounded-lg bg-slate-50 p-2">
          {list.length ? list.map((p) => (
            <button key={p.id} type="button" onClick={() => insert(p.phrase)}
              className="max-w-full truncate rounded-md bg-white px-2 py-1 text-start text-xs text-slate-800 ring-1 ring-inset ring-slate-200 hover:bg-brand-50 hover:ring-brand-200">
              {p.phrase}
            </button>
          )) : <p className="text-xs text-slate-500">{t('cs.phrases.empty')}</p>}
        </div>
      )}
    </div>
  );
}

/** Settings: manage my quick phrases. */
export function QuickPhrasesCard() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const phrases = usePhrases();
  const [field, setField] = useState<PhraseField>('any');
  const [text, setText] = useState('');
  const refresh = () => void qc.invalidateQueries({ queryKey: ['phrases'] });
  const add = useMutation({ mutationFn: () => api.addQuickPhrase(field, text.trim()), onSuccess: () => { setText(''); refresh(); } });
  const del = useMutation({ mutationFn: (id: string) => api.deleteQuickPhrase(id), onSuccess: refresh });
  return (
    <Card title={t('cs.phrases.title')}>
      <p className="mb-3 text-sm text-slate-500">{t('cs.phrases.help')}</p>
      {(add.error || del.error) && <Alert tone="error">{((add.error ?? del.error) as Error).message}</Alert>}
      {!phrases.data?.length && <p className="mb-3 text-sm text-slate-500">{t('cs.phrases.none')}</p>}
      <ul className="mb-4 divide-y divide-slate-100">
        {phrases.data?.map((p) => (
          <li key={p.id} className="flex items-start justify-between gap-2 py-2 text-sm">
            <div className="min-w-0">
              <span className="me-2 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">{t(`cs.phrases.fieldV.${p.field}`)}</span>
              <span className="whitespace-pre-line">{p.phrase}</span>
            </div>
            <Button size="sm" variant="ghost" icon={<Trash2 className="h-3.5 w-3.5" />} aria-label={t('common.delete')} onClick={() => del.mutate(p.id)} />
          </li>
        ))}
      </ul>
      <div className="grid gap-3 sm:grid-cols-[10rem_1fr_auto] sm:items-end">
        <Field label={t('cs.phrases.field')}>
          <Select value={field} onChange={(e) => setField(e.target.value as PhraseField)}>
            {FIELDS.map((f) => <option key={f} value={f}>{t(`cs.phrases.fieldV.${f}`)}</option>)}
          </Select>
        </Field>
        <Field label={t('cs.phrases.phrase')}><Textarea rows={1} value={text} onChange={(e) => setText(e.target.value)} /></Field>
        <Button disabled={!text.trim()} loading={add.isPending} onClick={() => add.mutate()}>{t('cs.phrases.add')}</Button>
      </div>
    </Card>
  );
}
