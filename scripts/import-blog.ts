/**
 * Converts an export of the old BlogPost table into Markdown posts.
 *
 *   npm run import:blog -- path/to/export.json [--force]
 *
 * Accepts JSON (an array, or an object holding one) or CSV. Existing posts are
 * left alone unless --force is given.
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse as parseCsv } from 'csv-parse/sync';
import matter from 'gray-matter';
import sanitizeHtml from 'sanitize-html';
import sharp from 'sharp';
import TurndownService from 'turndown';
import { categories, postSchema } from '../lib/post-schema';

type Row = Record<string, unknown>;

export function readExport(text: string, file: string): Row[] {
  if (file.toLowerCase().endsWith('.csv')) return parseCsv(text, { columns: true, bom: true, skip_empty_lines: true });
  const data: unknown = JSON.parse(text);
  if (Array.isArray(data)) return data;
  const nested = data && typeof data === 'object' ? Object.values(data).find(Array.isArray) : undefined;
  if (!nested) throw new Error('No list of posts found in that file');
  return nested;
}

const text = (row: Row, ...keys: string[]) => {
  for (const key of keys) if (row[key] !== null && row[key] !== undefined && row[key] !== '') return String(row[key]);
  return '';
};

export function htmlToMarkdown(html: string, title: string): string {
  const clean = sanitizeHtml(html, {
    allowedTags: ['h2', 'h3', 'h4', 'p', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'a', 'blockquote', 'br', 'hr', 'code', 'pre'],
    allowedAttributes: { a: ['href'] },
    allowedSchemes: ['https', 'http', 'mailto', 'tel'],
    transformTags: { h1: 'h2' },
  });
  const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
  const markdown = turndown.turndown(clean).trim();
  // Old posts repeat the title as their first heading. The page already shows it.
  const [first, ...rest] = markdown.split('\n');
  const body = first.replace(/^##\s+/, '').trim() === title.trim() ? rest.join('\n').trim() : markdown;
  // With the title gone, subheadings can move up a level.
  return /^## /m.test(body) ? body : body.replace(/^#(#{2,3} )/gm, '$1');
}

export function convertRow(row: Row, coverImage: string) {
  const title = text(row, 'title');
  const category = text(row, 'category');
  const published = text(row, 'publishedAt', 'published_at') || text(row, 'createdAt', 'created_at');
  const updated = text(row, 'updatedAt', 'updated_at');
  const known = (categories as readonly string[]).includes(category);
  const post = {
    title,
    slug: text(row, 'slug'),
    excerpt: text(row, 'excerpt'),
    category: known ? category : 'Home Improvement Tips',
    coverImage,
    coverImageAlt: coverImage ? text(row, 'coverImageAlt') || title : '',
    metaDescription: text(row, 'metaDescription', 'meta_description'),
    author: text(row, 'author') || 'Cornerstone Construction',
    // Anything not clearly published stays a draft.
    status: text(row, 'status').toUpperCase() === 'PUBLISHED' ? 'published' : 'draft',
    publishedDate: new Date(published).toISOString(),
    ...(updated ? { updatedDate: new Date(updated).toISOString() } : {}),
  };
  postSchema.parse(post);
  return {
    post,
    markdown: matter.stringify(`\n${htmlToMarkdown(text(row, 'content'), title)}\n`, post),
    note: known ? '' : `category "${category}" is not used on the new site, set to Home Improvement Tips`,
  };
}

async function localizeCover(source: string, slug: string): Promise<string> {
  const data = /^https?:/.test(source)
    ? Buffer.from(
        await fetch(source).then((r) => {
          if (!r.ok) throw new Error(`cover image returned ${r.status}`);
          return r.bytes();
        }),
      )
    : await readFile(source);
  await mkdir('public/images/blog', { recursive: true });
  await sharp(data).rotate().resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/images/blog/${slug}.jpg`);
  return `/images/blog/${slug}.jpg`;
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const file = args.find((a) => !a.startsWith('--'));
  if (!file) throw new Error('Usage: npm run import:blog -- path/to/export.json [--force]');

  const rows = readExport(await readFile(file, 'utf8'), file);
  const count = { published: 0, draft: 0, skipped: 0, failed: 0 };
  for (const row of rows) {
    const slug = text(row, 'slug');
    try {
      convertRow(row, ''); // Check the row, including its slug, before touching any file.
      const target = path.join('content', 'blog', `${slug}.md`);
      if (existsSync(target) && !force) {
        console.log(`skipped  ${slug} (already exists)`);
        count.skipped++;
        continue;
      }
      let cover = '';
      const source = text(row, 'coverImage', 'cover_image');
      if (source) {
        try {
          cover = await localizeCover(source, slug);
        } catch (error) {
          console.warn(`warning  ${slug}: cover image not saved, add one by hand (${(error as Error).message})`);
        }
      }
      const { post, markdown, note } = convertRow(row, cover);
      await writeFile(target, markdown);
      count[post.status as 'published' | 'draft']++;
      console.log(`${post.status.padEnd(9)}${slug}${note ? ` (${note})` : ''}`);
    } catch (error) {
      count.failed++;
      console.error(`failed   ${slug || '(no slug)'}: ${(error as Error).message}`);
    }
  }
  console.log(`\n${rows.length} in export: ${count.published} published, ${count.draft} drafts, ${count.skipped} skipped, ${count.failed} failed`);
  if (count.failed) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
