/** Shrinks a photo in the browser. Re encoding also strips location data. */
export async function compressImage(file: File): Promise<{ data: string; preview: string }> {
  if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type)) throw new Error('Please choose a JPG, PNG or WebP photo.');
  if (file.size > 20 * 1024 * 1024) throw new Error('Please choose a photo under 20 MB.');

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('That photo could not be opened. Please try a JPG or PNG.');
  }
  const canvas = document.createElement('canvas');
  try {
    for (const [side, quality] of [[1568, 0.8], [1200, 0.7], [900, 0.6]]) {
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      if (!context) break;
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const preview = canvas.toDataURL('image/jpeg', quality);
      // Three photos of this size stay under the hosting limit for one request.
      if (preview.length < 1_300_000) return { data: preview.slice(preview.indexOf(',') + 1), preview };
    }
  } finally {
    bitmap.close();
  }
  throw new Error('That photo is too large to send. Please try another.');
}
