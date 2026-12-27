import 'server-only';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getStore } from '@netlify/blobs';

/**
 * Private key value storage for leads and rate limits. Uses Netlify Blobs on
 * Netlify and the git ignored .data folder everywhere else.
 */
const onNetlify = () =>
  Boolean(
    process.env.NETLIFY_BLOBS_CONTEXT ||
      (globalThis as { netlifyBlobsContext?: unknown }).netlifyBlobsContext ||
      process.env.NETLIFY ||
      process.env.AWS_LAMBDA_FUNCTION_NAME,
  );

const blobs = () => getStore({ name: 'cornerstone', consistency: 'strong' });
const localPath = (key: string) =>
  path.join(/* turbopackIgnore: true */ process.cwd(), '.data', `${key.replace(/[^a-zA-Z0-9/_-]/g, '_')}.json`);

export async function readJson<T>(key: string): Promise<T | null> {
  if (onNetlify()) return (await blobs().get(key, { type: 'json' })) as T | null;
  try {
    return JSON.parse(await readFile(localPath(key), 'utf8')) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw error;
  }
}

export async function writeJson(key: string, value: unknown): Promise<void> {
  if (onNetlify()) {
    await blobs().setJSON(key, value);
    return;
  }
  const file = localPath(key);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(value, null, 2));
}
