import { readFileSync } from 'node:fs';
import matter from 'gray-matter';
import { expect, it } from 'vitest';
import { parsePost } from '@/lib/blog';
import { categories } from '@/lib/post-schema';

type Field = { name: string; options?: (string | { value: string })[] };
const config = matter(`---\n${readFileSync('public/admin/config.yml', 'utf8')}\n---\n`).data as { collections: { fields: Field[] }[] };
const fields = config.collections[0].fields;

it('offers the same categories as the site', () => {
  expect(fields.find((f) => f.name === 'category')?.options).toEqual([...categories]);
});

it('accepts a post saved by the editor with the optional fields left empty', () => {
  const saved = `---
title: Spring Roof Checklist
slug: spring-roof-checklist
status: draft
excerpt: What to look for.
category: Roofing
coverImage: ""
coverImageAlt: ""
metaDescription: ""
author: Cornerstone Construction
publishedDate: 2027-01-04T09:00:00.000-06:00
updatedDate: ""
---
Body text.
`;
  const post = parsePost(saved, 'spring-roof-checklist.md');
  expect(post.publishedDate).toBe('2027-01-04T15:00:00.000Z');
  expect(post.updatedDate).toBeUndefined();
  expect(fields.map((f) => f.name).sort()).toEqual([...Object.keys(matter(saved).data), 'body'].sort());
});
