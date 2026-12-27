'use client';

import { useEffect, useState } from 'react';
import { flags } from '@/lib/flags';

/** Asks an API route whether its keys and flags are set. Null while checking. */
export function useAvailable(url: string, enabled = true): boolean | null {
  const [available, setAvailable] = useState<boolean | null>(flags.staticPreview ? false : null);
  useEffect(() => {
    if (!enabled || flags.staticPreview) return;
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((r) => r.json())
      .then((r: { available: boolean }) => setAvailable(r.available))
      .catch(() => {
        // If the check itself fails, let the visitor try. Sending has its own error message.
        if (!controller.signal.aborted) setAvailable(true);
      });
    return () => controller.abort();
  }, [url, enabled]);
  return available;
}
