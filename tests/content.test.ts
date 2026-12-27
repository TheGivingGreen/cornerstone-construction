import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { getPosts, parsePost } from '@/lib/blog';
import { imageSchema } from '@/lib/images';
import { services } from '@/lib/services';
import { convertRow, htmlToMarkdown, readExport } from '@/scripts/import-blog';

describe('search files', () => {
  it('lists every service and the existing article', () => {
    const urls = sitemap().map((e) => e.url);
    expect(services).toHaveLength(10);
    for (const s of services) {
      expect(urls).toContain(`https://cornerstone.construction/services/${s.slug}`);
      expect(readFileSync('public/llms.txt', 'utf8')).toContain(`/services/${s.slug})`);
    }
    expect(urls).toContain('https://cornerstone.construction/blog/choosing-the-right-roofing-material-for-missouri-and-illinois-weather');
    expect(new Set(urls).size).toBe(urls.length);
    expect(robots()).toMatchObject({ rules: { disallow: '/api/' }, sitemap: 'https://cornerstone.construction/sitemap.xml' });
  });
});

describe('blog', () => {
  const file = readFileSync('content/blog/choosing-the-right-roofing-material-for-missouri-and-illinois-weather.md', 'utf8');

  it('hides drafts outside development', () => {
    expect(parsePost(file.replace('status: published', 'status: draft'), 'x.md').status).toBe('draft');
    expect(getPosts().every((p) => p.status === 'published')).toBe(true);
  });

  it('explains mistakes in plain words', () => {
    expect(() => parsePost(file.replace('category: Roofing', 'category: Roofs'), 'x.md')).toThrow(/x\.md needs fixing: category/);
  });

  const row = { title: 'A Post', slug: 'a-post', excerpt: 'Short', content: '<h1>A Post</h1><h3>Part</h3><p onclick="x()">Hi <b>there</b><script>alert(1)</script></p><a href="javascript:x">y</a>', category: 'Construction Tips', status: 'DRAFT', publishedAt: '', createdAt: '2026-01-02T03:04:05.000Z' };

  it('imports safely and keeps slug, date and draft status', () => {
    const { markdown, note } = convertRow(row, '');
    const post = parsePost(markdown, 'a-post.md');
    expect(post).toMatchObject({ slug: 'a-post', status: 'draft', publishedDate: '2026-01-02T03:04:05.000Z', category: 'Home Improvement Tips' });
    expect(post.body).toContain('## Part');
    expect(post.body).not.toMatch(/script|onclick|javascript|A Post/);
    expect(note).toContain('Construction Tips');
  });

  it('refuses unsafe slugs', () => {
    expect(() => convertRow({ ...row, slug: '../../evil' }, '')).toThrow();
  });

  it('reads JSON and CSV exports', () => {
    expect(readExport('{"posts":[{"slug":"a"}]}', 'x.json')).toEqual([{ slug: 'a' }]);
    expect(readExport('slug,content\na,"<p>1, 2</p>"', 'x.csv')).toEqual([{ slug: 'a', content: '<p>1, 2</p>' }]);
  });

  it('keeps headings when the title is not repeated', () => {
    expect(htmlToMarkdown('<h2>One</h2><p>x</p>', 'Other')).toBe('## One\n\nx');
  });
});

describe('photos', () => {
  it('checks the real file type', () => {
    expect(imageSchema.safeParse(Buffer.from('<svg onload=alert(1)></svg>').toString('base64')).success).toBe(false);
    expect(imageSchema.safeParse('not base64!').success).toBe(false);
    const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(20)]).toString('base64');
    expect(imageSchema.parse(jpeg).type).toBe('image/jpeg');
  });
});

describe('repository', () => {
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' }).trim().split('\n');
  const source = files.filter((f) => /^(app|components|lib|public|content)\//.test(f) && /\.(tsx?|css|md|txt|html|yml|svg)$/.test(f)).map((f) => [f, readFileSync(f, 'utf8')]);

  it('has no leftovers from the old site', () => {
    for (const [file, text] of source) {
      expect(text, file).not.toMatch(/abacus|sovereign|328-0973|271-1612/i);
      if (file !== 'lib/sarah-prompt.md' && file !== 'lib/damage-analyzer.ts') expect(text, file).not.toMatch(/premium|high[- ]end|[–—]/i);
    }
  });

  it('has a local file for every image it names', () => {
    const images = new Set(files.filter((f) => f.startsWith('public/')).map((f) => f.slice(6)));
    for (const s of services) if (s.image) expect(images).toContain(s.image.src);
    for (const p of getPosts()) if (p.coverImage) expect(images).toContain(p.coverImage);
    expect(readdirSync('public/logos')).toHaveLength(3);
  });
});
