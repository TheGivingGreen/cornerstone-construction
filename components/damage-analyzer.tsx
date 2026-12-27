'use client';

import { Camera, LoaderCircle, Phone, Upload } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { type DragEvent, useEffect, useRef, useState } from 'react';
import { business } from '@/lib/business';
import { compressImage } from '@/lib/compress-image';
import { postStream } from '@/lib/stream-client';
import { useAvailable } from './use-available';

const AiMarkdown = dynamic(() => import('./markdown').then((m) => m.AiMarkdown));

export function DamageAnalyzer() {
  const available = useAvailable('/api/analyze-damage');
  const [photo, setPhoto] = useState<{ data: string; preview: string } | null>(null);
  const [result, setResult] = useState('');
  const [status, setStatus] = useState<'idle' | 'working' | 'done'>('idle');
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const request = useRef<AbortController>(null);
  useEffect(() => () => request.current?.abort(), []);

  async function choose(file?: File) {
    if (!file) return;
    request.current?.abort();
    setError('');
    setResult('');
    setStatus('idle');
    try {
      setPhoto(await compressImage(file));
    } catch (e) {
      setPhoto(null);
      setError((e as Error).message);
    }
  }

  async function analyze() {
    if (!photo) return;
    const controller = new AbortController();
    request.current = controller;
    setStatus('working');
    setError('');
    setResult('');
    try {
      await postStream('/api/analyze-damage', { image: photo.data }, (e) => e.type === 'text' && setResult((r) => r + e.text), controller.signal);
      setStatus('done');
    } catch (e) {
      if (controller.signal.aborted) return;
      setStatus('idle');
      setError(`${(e as Error).message} Please try again, or call ${business.phone}.`);
    }
  }

  const drop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    if (available && status !== 'working') void choose(event.dataTransfer.files[0]);
  };

  const picker = (label: string, icon: typeof Upload, capture?: boolean) => {
    const Icon = icon;
    return (
      <label
        className={`btn border border-navy-300 bg-white text-navy-900 focus-within:outline-3 focus-within:outline-teal-500 hover:bg-navy-50 ${capture ? 'md:hidden' : ''} ${status === 'working' ? 'pointer-events-none opacity-60' : 'cursor-pointer'}`}
      >
        <Icon className="size-5" aria-hidden />
        {label}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic"
          capture={capture ? 'environment' : undefined}
          disabled={status === 'working'}
          className="sr-only"
          onChange={(e) => {
            void choose(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </label>
    );
  };

  return (
    <section className="py-20" aria-labelledby="analyzer-title">
      <div className="container-page max-w-4xl!">
        <div className="mb-8 text-center">
          <p className="section-label">AI photo assessment</p>
          <h2 id="analyzer-title" className="text-3xl font-bold md:text-4xl">Have a Photo of the Problem?</h2>
          <p className="mt-4 text-lg text-navy-600">Share a photo and get a quick preliminary look at what may be going on.</p>
        </div>

        {available === false ? (
          <p className="card text-center">
            Photo assessment is turned off right now. Call or text <a href={business.phoneHref} className="font-semibold underline">{business.phone}</a> and our team will take a look.
          </p>
        ) : (
          <div
            className={`rounded-xl border-2 border-dashed p-6 text-center sm:p-10 ${dragging ? 'border-teal-500 bg-teal-50' : 'border-navy-300 bg-navy-50'}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={drop}
          >
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- local preview of the visitor's own file
              <img src={photo.preview} alt="The photo you chose" className="mx-auto mb-6 max-h-80 rounded-lg" />
            ) : (
              <p className="mb-6 text-navy-700">Drag a photo here, or choose one from your device.</p>
            )}
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              {picker('Take a Photo', Camera, true)}
              {picker(photo ? 'Choose Another' : 'Choose a Photo', Upload)}
              {photo && status !== 'done' && (
                <button type="button" className="btn btn-primary disabled:opacity-60" disabled={status === 'working'} onClick={analyze}>
                  {status === 'working' && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
                  {status === 'working' ? 'Looking at your photo...' : 'Assess This Photo'}
                </button>
              )}
            </div>
            <p className="mt-4 text-sm text-navy-600">JPG, PNG or WebP, up to 20 MB. Your photo is sent to our AI provider for this assessment and is not saved by this website.</p>
          </div>
        )}

        {error && <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800">{error}</p>}

        {result && (
          <div className="card mt-6">
            <div className="prose prose-compact" aria-live="polite" aria-busy={status === 'working'}>
              <AiMarkdown>{result}</AiMarkdown>
            </div>
            <p className="mt-6 rounded-lg bg-navy-50 p-4 text-sm text-navy-700">
              Note: This is an AI assisted preliminary visual assessment and does not replace a professional on site inspection by our team.
            </p>
            {status === 'done' && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn btn-primary">Request Free Inspection</Link>
                <a href={business.phoneHref} className="btn border border-navy-300 hover:bg-navy-50">
                  <Phone className="size-5" aria-hidden />
                  Call {business.phone}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
