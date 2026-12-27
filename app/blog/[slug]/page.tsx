import { ArrowLeft } from 'lucide-react';
import Image from '@/components/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/json-ld';
import { ArticleMarkdown } from '@/components/markdown';
import { CtaSection } from '@/components/sections';
import { formatDate, getPost, getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { postJsonLd } from '@/lib/structured-data';

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

type Props = PageProps<'/blog/[slug]'>;

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return pageMetadata({
    title: post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage || undefined,
    article: { publishedTime: post.publishedDate, modifiedTime: post.updatedDate, authors: [post.author] },
  });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <article className="mx-auto w-full max-w-3xl px-4 pt-44 pb-20 sm:px-6">
        <Link href="/blog" className="mb-8 inline-flex items-center gap-2 rounded font-semibold text-teal-700 hover:underline">
          <ArrowLeft className="size-4" aria-hidden /> Back to Blog
        </Link>
        {post.status === 'draft' && <p className="mb-6 rounded-lg bg-red-700 px-4 py-2 font-semibold text-white">Draft preview. Visitors cannot see this post.</p>}
        <p className="section-label">{post.category}</p>
        <h1 className="text-3xl font-bold text-balance md:text-4xl">{post.title}</h1>
        <p className="mt-4 text-navy-600">
          <time dateTime={post.publishedDate}>{formatDate(post.publishedDate)}</time> by {post.author}
        </p>
        {post.coverImage && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-xl bg-navy-100">
            <Image src={post.coverImage} alt={post.coverImageAlt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
        )}
        <div className="prose prose-article mt-10">
          <ArticleMarkdown>{post.body}</ArticleMarkdown>
        </div>
      </article>
      <CtaSection />
    </>
  );
}
