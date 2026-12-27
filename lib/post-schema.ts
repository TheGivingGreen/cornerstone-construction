import { z } from 'zod';

export const categories = ['Roofing', 'Storm & Water Damage', 'Remodeling', 'Commercial', 'Outdoor & Site Work', 'Home Improvement Tips'] as const;

const date = z.preprocess((v) => (v instanceof Date ? v.toISOString() : v), z.string().refine((v) => !Number.isNaN(Date.parse(v)), 'is not a valid date'));
const optionalText = z.string().nullish().transform((v) => v ?? '');

export const postSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'may only use lowercase letters, numbers and hyphens'),
  excerpt: z.string().min(1),
  category: z.enum(categories),
  coverImage: optionalText.refine((v) => !v || v.startsWith('/images/blog/'), 'must be in /images/blog/'),
  coverImageAlt: optionalText,
  metaDescription: optionalText,
  author: z.string().nullish().transform((v) => v || 'Cornerstone Construction'),
  status: z.enum(['draft', 'published']),
  publishedDate: date,
  updatedDate: z.preprocess((v) => (v === '' || v === null ? undefined : v), date.optional()),
});
