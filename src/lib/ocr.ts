/**
 * On-device text recognition for photographed lab reports (Tesseract, English).
 * The engine and model are served from our own site (/ocr, copied at build time);
 * the image never leaves the device.
 */
type Worker = { recognize: (img: Blob) => Promise<{ data: { text: string } }>; terminate: () => Promise<unknown> };
let worker: Promise<Worker> | null = null;
let listener: ((p: number) => void) | null = null;

async function getWorker(): Promise<Worker> {
  if (!worker) {
    worker = (async () => {
      const { createWorker } = await import('tesseract.js');
      const base = `${import.meta.env.BASE_URL}ocr/`;
      return createWorker('eng', 1, {
        workerPath: `${base}worker.min.js`, corePath: base, langPath: `${base}lang`, gzip: true,
        logger: (m: { status: string; progress: number }) => { if (m.status === 'recognizing text') listener?.(m.progress); },
      }) as unknown as Worker;
    })();
    worker.catch(() => { worker = null; });
  }
  return worker;
}

export async function recognizeText(image: Blob, onProgress?: (fraction: number) => void): Promise<string> {
  const w = await getWorker();
  listener = onProgress ?? null;
  try { return (await w.recognize(image)).data.text; } finally { listener = null; }
}
