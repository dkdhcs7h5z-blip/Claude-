// Copies the text-recognition engine and English model into public/ocr so lab
// photos are read on the device from our own site (no third-party requests).
import { cpSync, mkdirSync } from 'node:fs';
const out = 'public/ocr';
mkdirSync(`${out}/lang`, { recursive: true });
cpSync('node_modules/tesseract.js/dist/worker.min.js', `${out}/worker.min.js`);
for (const f of ['tesseract-core-lstm.wasm.js', 'tesseract-core-simd-lstm.wasm.js']) cpSync(`node_modules/tesseract.js-core/${f}`, `${out}/${f}`);
cpSync('node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', `${out}/lang/eng.traineddata.gz`);
console.log('copied OCR engine to public/ocr');
