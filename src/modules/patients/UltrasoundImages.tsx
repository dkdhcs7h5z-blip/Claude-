import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Camera, ExternalLink, ImagePlus, Images, Trash2 } from 'lucide-react';
import { api } from '@/data';
import { Alert, Button, Card, Field, Input, Modal, Spinner } from '@/components/ui';
import type { DocumentContext, DocumentMeta, Patient } from '@/data/types';
import { MAX_UPLOAD_BYTES } from '@/lib/files';
import { prepareImage } from '@/lib/images';
import { formatDate, formatDateTime } from '@/lib/format';
import { useLang } from '@/lib/queries';

function Thumb({ doc, onOpen }: { doc: DocumentMeta; onOpen: () => void }) {
  const lang = useLang();
  // thumbnails use short-lived links without an audit entry; opening the image is audited
  const url = useQuery({ queryKey: ['doc-thumb', doc.id], queryFn: () => api.getDocumentUrl(doc, { audit: false }), staleTime: 45_000 });
  return (
    <button type="button" onClick={onOpen} className="group overflow-hidden rounded-lg border border-slate-200 bg-slate-900 text-start focus-visible:ring-2 focus-visible:ring-brand-500">
      <div className="flex aspect-[4/3] items-center justify-center">
        {url.data ? <img src={url.data} alt={doc.description ?? doc.file_name} loading="lazy" className="h-full w-full object-cover transition group-hover:opacity-90" />
          : <Spinner />}
      </div>
      <p className="truncate bg-white px-2 py-1 text-xs text-slate-600">{doc.description || formatDate(doc.uploaded_at, lang)}</p>
    </button>
  );
}

/** Ultrasound images of one specialty: add from the device or take a photo with the camera. */
export function UltrasoundImages({ patient, context, canRead, canUpload, canArchive }: {
  patient: Patient; context: DocumentContext; canRead: boolean; canUpload: boolean; canArchive: boolean;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const pickRef = useRef<HTMLInputElement>(null);
  const camRef = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const [viewing, setViewing] = useState<{ doc: DocumentMeta; url: string } | null>(null);

  const docs = useQuery({ queryKey: ['documents', patient.id], queryFn: () => api.listDocuments(patient.id), enabled: canRead });
  const images = (docs.data ?? []).filter((d) => d.category === 'ultrasound' && d.context === context && d.mime_type.startsWith('image/'));

  const upload = useMutation({
    mutationFn: async (files: File[]) => {
      for (let i = 0; i < files.length; i++) {
        setProgress(t('usImages.uploading', { n: i + 1, total: files.length }));
        const f = await prepareImage(files[i]);
        if (f.size > MAX_UPLOAD_BYTES) throw new Error(t('documents.tooLarge'));
        await api.uploadDocument(patient, f, { category: 'ultrasound', context, description: note.trim() || undefined });
      }
    },
    onSuccess: () => { setNote(''); void qc.invalidateQueries({ queryKey: ['documents', patient.id] }); },
    onError: (e) => setError((e as Error).message),
    onSettled: () => { setProgress(null); if (pickRef.current) pickRef.current.value = ''; if (camRef.current) camRef.current.value = ''; },
  });
  const archive = useMutation({
    mutationFn: (id: string) => api.archiveDocument(id),
    onSuccess: () => { setViewing(null); void qc.invalidateQueries({ queryKey: ['documents', patient.id] }); },
    onError: (e) => setError((e as Error).message),
  });

  const onFiles = (list: FileList | null) => {
    setError(null);
    const files = [...(list ?? [])].filter((f) => f.type.startsWith('image/') || /\.(heic|heif|jpe?g|png|webp)$/i.test(f.name));
    if (files.length) upload.mutate(files);
  };
  const open = async (doc: DocumentMeta) => {
    try { setViewing({ doc, url: await api.getDocumentUrl(doc) }); } catch (e) { setError((e as Error).message); }
  };

  if (!canRead) return null;
  return (
    <Card title={<span className="inline-flex items-center gap-2"><Images className="h-4 w-4 text-brand-700" />{t('usImages.title')}</span>}>
      <div className="space-y-3">
        {error && <Alert tone="error">{error}</Alert>}
        {canUpload && (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <Field label={t('usImages.note')}>
                <Input value={note} placeholder={t('usImages.notePlaceholder')} onChange={(e) => setNote(e.target.value)} />
              </Field>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="button" icon={<Camera className="h-4 w-4" />} loading={upload.isPending} onClick={() => camRef.current?.click()}>{t('usImages.camera')}</Button>
              <Button type="button" variant="secondary" icon={<ImagePlus className="h-4 w-4" />} disabled={upload.isPending} onClick={() => pickRef.current?.click()}>{t('usImages.add')}</Button>
            </div>
            {/* the camera input opens the device camera on phones and tablets */}
            <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" aria-label={t('usImages.camera')}
              onChange={(e) => onFiles(e.target.files)} />
            <input ref={pickRef} type="file" accept="image/*,.heic,.heif" multiple className="hidden" aria-label={t('usImages.add')}
              onChange={(e) => onFiles(e.target.files)} />
          </div>
        )}
        {progress && <p className="text-sm text-brand-800">{progress}</p>}
        {docs.isLoading ? <Spinner /> : !images.length ? <p className="text-sm text-slate-500">{t('usImages.none')}</p> : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((d) => <Thumb key={d.id} doc={d} onOpen={() => void open(d)} />)}
          </div>
        )}
      </div>

      {viewing && (
        <Modal wide open onClose={() => setViewing(null)} title={viewing.doc.description || t('usImages.title')}
          footer={<>
            {canArchive && (
              <Button variant="ghost" icon={<Trash2 className="h-4 w-4" />} loading={archive.isPending}
                onClick={() => { if (window.confirm(t('usImages.removeConfirm'))) archive.mutate(viewing.doc.id); }}>{t('usImages.remove')}</Button>
            )}
            <a href={viewing.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <ExternalLink className="h-4 w-4" />{t('usImages.original')}
            </a>
            <Button onClick={() => setViewing(null)}>{t('common.close')}</Button>
          </>}>
          <img src={viewing.url} alt={viewing.doc.description ?? viewing.doc.file_name} className="mx-auto max-h-[70vh] w-auto rounded-lg bg-slate-900" />
          <p className="text-center text-xs text-slate-500">{formatDateTime(viewing.doc.uploaded_at, lang)}</p>
        </Modal>
      )}
    </Card>
  );
}
