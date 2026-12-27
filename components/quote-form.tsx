'use client';

import { CheckCircle, LoaderCircle, Phone, Send, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, type SubmitEvent, useEffect, useRef, useState } from 'react';
import { business } from '@/lib/business';
import { contactMethods, projectTypes, propertyTypes, timelines } from '@/lib/quote-options';
import { useAvailable } from './use-available';

type Errors = Record<string, string[] | undefined>;

function Field({ name, label, error, optional, children }: { name: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-medium text-navy-800">
        {label} {optional ? <span className="font-normal text-navy-600">(optional)</span> : <span aria-hidden>*</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm() {
  const available = useAvailable('/api/quote');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [emergency, setEmergency] = useState(false);
  // Retries reuse the id, so one request never sends two alerts.
  const requestId = useRef('');
  const notice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'sent' || status === 'failed') notice.current?.focus();
  }, [status, message]);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    requestId.current ||= crypto.randomUUID();
    setStatus('sending');
    setErrors({});
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          isEmergency: data.has('isEmergency'),
          smsConsent: data.has('smsConsent'),
          requestId: requestId.current,
        }),
      });
      if (response.ok) return setStatus('sent');
      const result = (await response.json()) as { error?: string; fields?: Errors };
      setErrors(result.fields ?? {});
      setMessage(result.error ?? 'We could not send your request.');
    } catch {
      setMessage('We could not send your request. Please check your connection.');
    }
    setStatus('failed');
  }

  const props = (name: string) => ({
    id: name,
    name,
    className: 'field',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: string) => errors[name]?.[0];
  const select = (name: string, label: string, prompt: string, options: readonly string[]) => (
    <Field name={name} label={label} error={error(name)}>
      <select {...props(name)} required defaultValue="">
        <option value="" disabled>
          {prompt}
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </Field>
  );

  if (status === 'sent') {
    return (
      <div ref={notice} tabIndex={-1} role="status" className="rounded-xl border border-teal-200 bg-teal-50 p-8 text-center outline-none">
        <CheckCircle className="mx-auto mb-4 size-14 text-teal-600" aria-hidden />
        <h3 className="text-2xl font-bold">Thank you. We have your request.</h3>
        <p className="mt-3 text-navy-700">Our team will contact you within 1 business day.</p>
        <p className="mt-3 text-navy-700">
          For an emergency, call or text{' '}
          <a href={business.phoneHref} className="font-semibold text-red-700 underline">{business.phone}</a> now.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {available === false && (
        <p role="status" className="rounded-lg border border-navy-200 bg-navy-50 p-4 text-navy-800">
          Online requests are turned off right now. Please call or text{' '}
          <a href={business.phoneHref} className="font-semibold underline">{business.phone}</a>.
        </p>
      )}

      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <label className="flex items-start gap-3 font-semibold text-red-800">
          <input type="checkbox" name="isEmergency" className="mt-0.5 size-5 shrink-0 accent-red-700" onChange={(e) => setEmergency(e.target.checked)} />
          This is an emergency
        </label>
        <div role="status">
          {emergency && (
            <a href={business.phoneHref} className="btn btn-emergency mt-4 w-full">
              <Phone className="size-5 shrink-0" aria-hidden />
              Call our 24/7 line now: {business.phone}
            </a>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field name="firstName" label="First Name" error={error('firstName')}>
          <input {...props('firstName')} required maxLength={60} autoComplete="given-name" />
        </Field>
        <Field name="lastName" label="Last Name" error={error('lastName')}>
          <input {...props('lastName')} required maxLength={60} autoComplete="family-name" />
        </Field>
        <Field name="email" label="Email" error={error('email')}>
          <input {...props('email')} type="email" required maxLength={200} autoComplete="email" />
        </Field>
        <Field name="phone" label="Phone" error={error('phone')}>
          <input {...props('phone')} type="tel" required maxLength={30} autoComplete="tel" />
        </Field>
        <Field name="address" label="Property Address" optional error={error('address')}>
          <input {...props('address')} maxLength={200} autoComplete="street-address" />
        </Field>
        <Field name="city" label="City" optional error={error('city')}>
          <input {...props('city')} maxLength={100} autoComplete="address-level2" />
        </Field>
        {select('projectType', 'Project Type', 'Select a service', projectTypes)}
        {select('propertyType', 'Property Type', 'Select a property type', propertyTypes)}
        {select('timeline', 'Timeline', 'Select a timeline', timelines)}
        {select('preferredContact', 'Preferred Contact', 'Select a preference', contactMethods)}
      </div>

      <Field name="projectDescription" label="Project Description" error={error('projectDescription')}>
        <textarea
          {...props('projectDescription')}
          required
          rows={5}
          maxLength={4000}
          placeholder="What work needs to be done? What condition is the property in now?"
        />
      </Field>

      <div className="hidden" aria-hidden>
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex items-start gap-3 rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm leading-relaxed text-navy-700">
        <input type="checkbox" name="smsConsent" className="mt-0.5 size-5 shrink-0 accent-teal-700" />
        <span>
          I agree to receive text messages from Cornerstone General Contractors about my project at the phone number provided. Consent is
          not a condition of purchase. Message and data rates may apply. Message frequency varies. Reply STOP to opt out or HELP for help.
          See our{' '}
          <Link href="/sms-terms" className="font-semibold text-teal-800 underline">SMS Terms &amp; Privacy</Link>.
        </span>
      </label>

      {status === 'failed' && (
        <div ref={notice} tabIndex={-1} role="alert" className="flex gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 outline-none">
          <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>
            {message} Your answers are still here, so you can try again, or call or text{' '}
            <a href={business.phoneHref} className="font-semibold underline">{business.phone}</a>.
          </p>
        </div>
      )}

      <p className="text-sm text-navy-600">
        By submitting this form, you agree to be contacted by Cornerstone Construction about your project. See our{' '}
        <Link href="/privacy" className="font-semibold text-navy-800 underline">Privacy Policy</Link>.
      </p>

      <button type="submit" disabled={status === 'sending' || available === false} className="btn btn-primary w-full text-lg disabled:opacity-60">
        {status === 'sending' ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
        {status === 'sending' ? 'Sending...' : 'Request Your Free Quote'}
      </button>
    </form>
  );
}
