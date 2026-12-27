import type { ComponentProps } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { withBasePath } from '@/lib/base-path';
import { business } from '@/lib/business';

/** Blog bodies, written by the Cornerstone team. Raw HTML is never rendered. */
export function ArticleMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} urlTransform={(url) => (/^(https?:|mailto:|tel:|\/|#)/i.test(url) ? withBasePath(url) : '')}>
      {children}
    </ReactMarkdown>
  );
}

const Link = ({ href, children }: ComponentProps<'a'>) =>
  href === business.phoneHref ? <a href={href}>{children}</a> : <>{children}</>;

/** Model output. No HTML, images or links, except Cornerstone's own phone number. */
export function AiMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      disallowedElements={['img']}
      urlTransform={(url) => (url === business.phoneHref ? url : '')}
      components={{ a: Link }}
    >
      {children.replaceAll(business.phone, `[${business.phone}](${business.phoneHref})`)}
    </ReactMarkdown>
  );
}
