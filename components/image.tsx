import NextImage, { type ImageProps } from 'next/image';
import { withBasePath } from '@/lib/base-path';

/** Use this instead of next/image, so files in public/ also load in the GitHub Pages preview. */
export default function Image({ src, alt, ...props }: ImageProps) {
  return <NextImage src={typeof src === 'string' ? withBasePath(src) : src} alt={alt} {...props} />;
}
