/**
 * Prepares a photo for upload: very large images (e.g. 12 MP camera photos) are
 * scaled to at most 2400 px and re-encoded as JPEG — ample for ultrasound detail —
 * so uploads are fast on clinic Wi-Fi. Anything that cannot be decoded is sent as is.
 */
export const IMAGE_MAX_EDGE = 2400;
export const IMAGE_RECOMPRESS_ABOVE = 1.5 * 1024 * 1024;

export function scaledSize(w: number, h: number, max = IMAGE_MAX_EDGE): { w: number; h: number } {
  const k = Math.min(1, max / Math.max(w, h));
  return { w: Math.round(w * k), h: Math.round(h * k) };
}

export async function prepareImage(file: File): Promise<File> {
  if (!file.type.startsWith('image/') || file.size <= IMAGE_RECOMPRESS_ABOVE) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const { w, h } = scaledSize(bitmap.width, bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, w, h);
    bitmap.close?.();
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.88));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg', lastModified: file.lastModified });
  } catch {
    return file;
  }
}
