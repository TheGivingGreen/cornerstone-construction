import { z } from 'zod';

export const MAX_IMAGE_BYTES = 1.5 * 1024 * 1024;

export type ImageType = 'image/jpeg' | 'image/png' | 'image/webp';

/** Reads the real type from the file's first bytes rather than trusting the browser. */
export function detectImageType(data: Buffer): ImageType | null {
  if (data.length < 12) return null;
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return 'image/jpeg';
  if (data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (data.toString('latin1', 0, 4) === 'RIFF' && data.toString('latin1', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/** Base64 image text in, verified image out. */
export const imageSchema = z
  .string()
  .max(Math.ceil(MAX_IMAGE_BYTES / 3) * 4 + 4, 'That photo is too large.')
  .regex(/^[A-Za-z0-9+/]+={0,2}$/, 'That file is not a supported photo.')
  .transform((data, ctx) => {
    const type = detectImageType(Buffer.from(data, 'base64'));
    if (!type) {
      ctx.addIssue({ code: 'custom', message: 'Please use a JPG, PNG or WebP photo.' });
      return z.NEVER;
    }
    return { type, data };
  });

export type Photo = z.output<typeof imageSchema>;
