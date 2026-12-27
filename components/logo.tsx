import Image from 'next/image';
import { business } from '@/lib/business';

/** The original logo, shown in white for navy backgrounds. */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/cornerstone-logo.png"
      alt={business.legalName}
      width={500}
      height={159}
      sizes="256px"
      priority={priority}
      className={`brightness-0 invert ${className ?? ''}`}
    />
  );
}
