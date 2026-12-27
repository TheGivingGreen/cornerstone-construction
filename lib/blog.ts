import 'server-only';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';
import type { z } from 'zod';
import { flags } from './flags';
import { postSchema } from './post-schema';

export type Post = z.output<typeof postSchema> & { body: string };

export function parsePost(source: string, file: string): Post {
  const { data, content } = matter(source);
  const parsed = postSchema.safeParse(data);
  if (!parsed.success) {
    const problems = parsed.error.issues.map((i) => `${i.path.join('.')} ${i.message}`).join('; ');
    throw new Error(`Blog post ${file} needs fixing: ${problems}`);
  }
  return { ...parsed.data, body: content.trim() };
}

const directory = path.join(process.cwd(), 'content', 'blog');

/** Posts visitors may see, newest first. */
export const getPosts = cache((): Post[] => {
  const posts = readdirSync(directory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => parsePost(readFileSync(path.join(directory, file), 'utf8'), file));
  const slugs = new Set<string>();
  for (const { slug } of posts) {
    if (slugs.has(slug)) throw new Error(`Two blog posts use the slug "${slug}". Each needs its own.`);
    slugs.add(slug);
  }
  return posts
    .filter((post) => post.status === 'published' || flags.showDrafts)
    .sort((a, b) => Date.parse(b.publishedDate) - Date.parse(a.publishedDate));
});

export const getPost = (slug: string) => getPosts().find((post) => post.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'America/Chicago' });
