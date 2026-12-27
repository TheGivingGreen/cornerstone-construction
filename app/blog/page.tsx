import Image from '@/components/image';
import Link from 'next/link';
import { BrandPanel, CtaSection } from '@/components/sections';
import { formatDate, getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Construction and Roofing Blog',
  description:
    'Practical guidance on roofing, storm and water damage, remodeling and property care for owners across the St. Louis metro and nearby Illinois.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <div className="container-page pt-44 pb-24">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="section-label">Insights and advice</p>
          <h1 className="text-4xl font-bold md:text-5xl">The Cornerstone Blog</h1>
          <p className="mt-4 text-lg text-navy-600">
            Practical guidance on roofing, storm and water damage, remodeling, and protecting your property across the St. Louis metro and
            nearby Illinois.
          </p>
        </div>
        {posts.length === 0 && <p className="text-center text-navy-600">New articles are on the way.</p>}
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="flex h-full flex-col overflow-hidden rounded-xl border border-navy-100 shadow-sm transition-shadow hover:shadow-lg">
                <div className="relative aspect-video bg-navy-100">
                  {post.coverImage ? (
                    <Image src={post.coverImage} alt={post.coverImageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                  ) : (
                    <BrandPanel />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-semibold text-teal-700">
                    {post.category}
                    {post.status === 'draft' && <span className="ml-2 rounded bg-red-700 px-2 py-0.5 text-white">Draft</span>}
                  </p>
                  <h2 className="mt-2 text-xl font-bold">{post.title}</h2>
                  <p className="mt-3 mb-4 text-navy-600">{post.excerpt}</p>
                  <time dateTime={post.publishedDate} className="mt-auto text-sm text-navy-600">{formatDate(post.publishedDate)}</time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CtaSection />
    </>
  );
}
