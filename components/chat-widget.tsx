'use client';

import { LoaderCircle, MessageCircle, Paperclip, Phone, SendHorizontal, X } from 'lucide-react';
import dynamic from 'next/dynamic';
import { type ClipboardEvent, type KeyboardEvent, type SubmitEvent, useEffect, useRef, useState } from 'react';
import { business } from '@/lib/business';
import { MAX_MESSAGE_LENGTH, MAX_MESSAGES, MAX_PHOTOS } from '@/lib/chat-limits';
import { compressImage } from '@/lib/compress-image';
import { GREETING } from '@/lib/greeting';
import { postStream } from '@/lib/stream-client';
import { useAvailable } from './use-available';

const AiMarkdown = dynamic(() => import('./markdown').then((m) => m.AiMarkdown));

type Photo = { data: string; preview: string };
type Message = { role: 'user' | 'assistant'; text: string; photos?: Photo[] };

const URGENT = /\b(emergency|flood(ed|ing)?|burst|collaps(e|ed|ing)|sewage|gushing|pouring in|leaking (badly|now)|water (is )?(coming|pouring|everywhere)|active leak)\b/i;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [prompt, setPrompt] = useState(false);
  const available = useAvailable('/api/chat', opened);
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', text: GREETING }]);
  const [draft, setDraft] = useState('');
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const conversationId = useRef('');
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const files = useRef<HTMLInputElement>(null);

  // Greeting bubble: appears after 3 seconds, leaves 10 seconds later.
  useEffect(() => {
    if (opened) return;
    const show = setTimeout(() => setPrompt(true), 3_000);
    const hide = setTimeout(() => setPrompt(false), 13_000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [opened]);

  useEffect(() => {
    if (open) input.current?.focus();
    else if (opened) launcher.current?.focus();
  }, [open, opened]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, error, open]);

  const sentPhotos = messages.reduce((n, m) => n + (m.photos?.length ?? 0), 0);
  const full = messages.length >= MAX_MESSAGES;
  const urgent = messages.some((m) => m.role === 'user' && URGENT.test(m.text));

  function show() {
    setPrompt(false);
    setOpened(true);
    setOpen(true);
  }

  const close = () => setOpen(false);

  async function addPhoto(file?: File) {
    if (!file) return;
    if (sentPhotos + photos.length >= MAX_PHOTOS) return setError(`You can share up to ${MAX_PHOTOS} photos in one chat.`);
    setError('');
    try {
      const photo = await compressImage(file);
      setPhotos((p) => [...p, photo]);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function send(history: Message[]) {
    conversationId.current ||= crypto.randomUUID();
    setError('');
    setBusy(true);
    setMessages([...history, { role: 'assistant', text: '' }]);
    let reply = '';
    try {
      await postStream(
        '/api/chat',
        {
          conversationId: conversationId.current,
          messages: history.map((m) => (m.role === 'user' ? { role: m.role, text: m.text, photos: m.photos?.map((p) => p.data) ?? [] } : { role: m.role, text: m.text })),
        },
        (event) => {
          if (event.type !== 'text') return;
          reply += event.text;
          setMessages([...history, { role: 'assistant', text: reply }]);
        },
      );
      if (!reply.trim()) throw new Error('No reply came back.');
    } catch (e) {
      // Drop the partial reply so trying again sends a clean conversation.
      setMessages(history);
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function submit(event?: SubmitEvent) {
    event?.preventDefault();
    const text = draft.trim();
    if (busy || full || !available || (!text && !photos.length)) return;
    // After a failed reply the last message is still the visitor's, so join the two.
    const last = messages.at(-1);
    const history: Message[] =
      last?.role === 'user' && last.text.length + text.length < MAX_MESSAGE_LENGTH
        ? [...messages.slice(0, -1), { role: 'user', text: [last.text, text].filter(Boolean).join('\n'), photos: [...(last.photos ?? []), ...photos] }]
        : [...messages, { role: 'user', text, photos }];
    setDraft('');
    setPhotos([]);
    void send(history);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  }

  function onPaste(event: ClipboardEvent) {
    const file = [...event.clipboardData.files].find((f) => f.type.startsWith('image/'));
    if (file) {
      event.preventDefault();
      void addPhoto(file);
    }
  }

  return (
    <>
      {prompt && !open && (
        <div className="fixed right-4 bottom-24 z-30 flex w-64 items-start gap-2 rounded-xl border border-navy-100 bg-white p-4 shadow-lg">
          <button type="button" className="rounded text-left text-sm text-navy-800" onClick={show}>
            Need a project estimate or expert advice? I&apos;m here to help!
          </button>
          <button type="button" className="-mt-2 -mr-2 rounded p-2 text-navy-600 hover:text-navy-900" aria-label="Dismiss message" onClick={() => setPrompt(false)}>
            <X className="size-4" aria-hidden />
          </button>
        </div>
      )}

      <button
        ref={launcher}
        type="button"
        className={`fixed right-4 bottom-4 z-30 flex size-15 items-center justify-center rounded-full bg-teal-400 text-navy-950 shadow-lg transition-colors hover:bg-teal-300 ${open ? 'invisible' : ''}`}
        aria-label="Chat with Sarah, our AI assistant"
        aria-expanded={open}
        onClick={show}
      >
        <MessageCircle className="size-7" aria-hidden />
      </button>

      {opened && (
        <div
          role="dialog"
          aria-label="Chat with Sarah"
          hidden={!open}
          onKeyDown={(e) => e.key === 'Escape' && close()}
          className={`fixed inset-0 z-50 flex-col overflow-hidden bg-white shadow-2xl sm:inset-auto sm:right-4 sm:bottom-4 sm:h-[min(40rem,calc(100dvh-2rem))] sm:w-100 sm:rounded-2xl ${open ? 'flex' : 'hidden'}`}
        >
          <div className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white">
            <div>
              <p className="font-semibold">{business.name}</p>
              <p className="text-sm text-teal-200">AI Assistant</p>
            </div>
            <div className="flex items-center gap-1">
              <a href={business.phoneHref} className="flex items-center gap-1.5 rounded p-2 text-sm font-semibold hover:text-teal-200" aria-label={`Call ${business.phone}`}>
                <Phone className="size-4" aria-hidden />
                24/7
              </a>
              <button type="button" className="rounded p-2 hover:text-teal-200" aria-label="Close chat" onClick={close}>
                <X className="size-5" aria-hidden />
              </button>
            </div>
          </div>

          {urgent && (
            <a href={business.phoneHref} className="bg-red-700 px-4 py-3 text-center font-semibold text-white">
              Emergency? Call now: {business.phone}
            </a>
          )}

          <div ref={log} role="log" aria-label="Conversation" aria-busy={busy} tabIndex={0} className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-[0.95rem]">
            {messages.map((m, i) =>
              m.role === 'user' ? (
                <div key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-navy-800 px-4 py-2.5 wrap-anywhere whitespace-pre-wrap text-white">
                  {m.photos?.map((p, j) => (
                    // eslint-disable-next-line @next/next/no-img-element -- local preview of the visitor's own file
                    <img key={j} src={p.preview} alt="Photo you shared" className="mb-2 max-h-48 rounded-lg" />
                  ))}
                  {m.text}
                </div>
              ) : (
                <div key={i} className="prose prose-compact w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-navy-50 px-4 py-2.5">
                  {m.text ? (
                    <AiMarkdown>{m.text}</AiMarkdown>
                  ) : (
                    <span className="flex items-center gap-2 text-navy-600">
                      <LoaderCircle className="size-4 animate-spin" aria-hidden /> Sarah is typing
                    </span>
                  )}
                </div>
              ),
            )}
            {available === false && (
              <p className="rounded-lg bg-navy-50 p-3">
                Sarah is offline right now. Please call or text <a href={business.phoneHref} className="font-semibold underline">{business.phone}</a> or use our <a href="/contact" className="font-semibold underline">quote form</a>.
              </p>
            )}
            {full && (
              <p className="rounded-lg bg-navy-50 p-3">
                This chat has reached its limit. Please call or text <a href={business.phoneHref} className="font-semibold underline">{business.phone}</a> to continue.
              </p>
            )}
            {error && (
              <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
                {error} You can also call or text <a href={business.phoneHref} className="font-semibold underline">{business.phone}</a>.
                {messages.at(-1)?.role === 'user' && !busy && (
                  <button type="button" className="mt-2 block font-semibold underline" onClick={() => send(messages)}>
                    Try again
                  </button>
                )}
              </div>
            )}
          </div>

          <form onSubmit={submit} className="border-t border-navy-100 p-3">
            {photos.length > 0 && (
              <ul className="mb-2 flex gap-2">
                {photos.map((p, i) => (
                  <li key={i} className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element -- local preview of the visitor's own file */}
                    <img src={p.preview} alt={`Photo ${i + 1} to send`} className="size-16 rounded-lg object-cover" />
                    <button type="button" className="absolute -top-2 -right-2 rounded-full bg-navy-900 p-1 text-white" aria-label={`Remove photo ${i + 1}`} onClick={() => setPhotos((all) => all.filter((_, j) => j !== i))}>
                      <X className="size-3" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex items-end gap-1">
              <input ref={files} type="file" accept="image/jpeg,image/png,image/webp,image/heic" className="hidden" aria-hidden tabIndex={-1} data-testid="chat-photo" onChange={(e) => { void addPhoto(e.target.files?.[0]); e.target.value = ''; }} />
              <button type="button" className="rounded-lg p-2.5 text-navy-600 hover:bg-navy-50 hover:text-navy-900 disabled:opacity-50" aria-label="Attach a photo" disabled={busy || !available || full} onClick={() => files.current?.click()}>
                <Paperclip className="size-5" aria-hidden />
              </button>
              <textarea
                ref={input}
                rows={1}
                value={draft}
                maxLength={MAX_MESSAGE_LENGTH}
                aria-label="Message"
                placeholder="Type your message"
                className="field-sizing-content max-h-32 min-w-0 flex-1 resize-none rounded-lg border border-navy-400 px-3 py-2 text-base"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                onPaste={onPaste}
              />
              <button type="submit" className="rounded-lg bg-teal-400 p-2.5 text-navy-950 hover:bg-teal-300 disabled:opacity-50" aria-label="Send" disabled={busy || full || !available || (!draft.trim() && !photos.length)}>
                <SendHorizontal className="size-5" aria-hidden />
              </button>
            </div>
            <p className="mt-2 text-xs text-navy-600">Sarah is an AI assistant and can make mistakes.</p>
          </form>
        </div>
      )}
    </>
  );
}
