'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, FileText, Loader2, Phone, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import type { ChatMessage, LegalReference, SessionState } from '@/lib/types';
import { WHATSAPP_LINK, PRACTICE_AREAS } from '@/lib/constants';
import { AppointmentDialog } from '@/components/appointment-dialog';

const GREETING =
  'Selamat datang di Advokat AI Kusuma Nusantara. Saya dapat membantu Anda memahami persoalan hukum secara awal, mengenali peraturan yang relevan, dan memetakan langkah yang lazim dipertimbangkan.\n\nCeritakan apa yang terjadi dengan bahasa Anda sendiri. Bila memungkinkan, sebutkan kronologi singkat, pihak yang terlibat, dan dokumen yang Anda miliki.';

const SUGGESTIONS = [
  'Saya di-PHK tanpa surat resmi. Apa hak saya?',
  'Klien tidak membayar tagihan sesuai kontrak.',
  'Data pribadi saya bocor dari sebuah aplikasi.',
  'Ada sengketa waris dalam keluarga saya.',
];

function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={index} className="font-semibold text-legal-900">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

function TextBlock({ text }: { text: string }) {
  const lines = text.split('\n').filter((line) => line.trim().length > 0);
  if (lines.length === 0) return null;

  if (lines.length === 1) {
    return <p>{inline(lines[0])}</p>;
  }

  const first = lines[0].trim();
  const rest = lines.slice(1);
  const headingOnly = /^\*\*[^*]+\*\*$/.test(first);
  const restBullets = rest.every((line) => line.trim().startsWith('•'));
  const restNumbers = rest.every((line) => /^\d+\.\s/.test(line.trim()));

  if (headingOnly && (restBullets || restNumbers)) {
    return (
      <div>
        <p className="font-semibold text-legal-900">{first.slice(2, -2)}</p>
        {restBullets ? (
          <ul className="mt-2 space-y-1.5">
            {rest.map((line, index) => (
              <li key={index} className="flex gap-2 text-[13px] leading-relaxed">
                <span className="mt-[7px] h-1 w-1 shrink-0 bg-gold-600" aria-hidden />
                <span>{inline(line.replace(/^\s*•\s*/, ''))}</span>
              </li>
            ))}
          </ul>
        ) : (
          <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[13px] leading-relaxed">
            {rest.map((line, index) => (
              <li key={index} className="pl-1">{inline(line.replace(/^\s*\d+\.\s*/, ''))}</li>
            ))}
          </ol>
        )}
      </div>
    );
  }

  return <p className="whitespace-pre-line">{inline(text)}</p>;
}

function RichText({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/).filter((block) => block.trim().length > 0);
  return (
    <div className="space-y-3 text-[13.5px] leading-[1.8] text-legal-800/85">
      {blocks.map((block, index) => (
        <TextBlock key={index} text={block} />
      ))}
    </div>
  );
}

function ReferenceList({ references }: { references: LegalReference[] }) {
  if (!references || references.length === 0) return null;
  return (
    <div className="mt-4 border-t border-legal-900/10 pt-3.5">
      <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-legal-700/55">
        Rujukan peraturan
      </p>
      <ul className="mt-2.5 space-y-2">
        {references.map((reference, index) => (
          <li key={index} className="border border-legal-900/10 bg-sand-50/80 px-3 py-2.5">
            <p className="text-[12px] font-semibold leading-snug text-legal-900">{reference.title}</p>
            <p className="mt-0.5 text-[11px] text-gold-800">{reference.article}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-legal-800/65">{reference.note}</p>
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] text-legal-700/60 underline decoration-legal-900/20 underline-offset-2 transition-colors hover:text-legal-900"
            >
              <FileText className="h-3 w-3" aria-hidden />
              {reference.source}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function defaultAreaFor(intakeArea?: string | null): string {
  if (!intakeArea) return PRACTICE_AREAS[0].title;
  const exact = PRACTICE_AREAS.find((area) => area.title === intakeArea);
  if (exact) return exact.title;
  if (intakeArea.includes('Korporasi')) return 'Korporasi & Investasi';
  if (intakeArea.includes('Data')) return 'Data & Teknologi';
  if (intakeArea.includes('Pidana')) return 'Sengketa & Litigasi';
  if (intakeArea.includes('Kepailitan')) return 'Sengketa & Litigasi';
  if (intakeArea.includes('Konsumen')) return 'Sengketa & Litigasi';
  return 'Lainnya';
}

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [session, setSession] = useState<SessionState | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const loadSession = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/session', { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || 'Sesi tidak dapat dimuat.');
      setSession(data.session);
      setMessages(data.messages || []);
    } catch {
      setError('Sesi tidak dapat dimuat. Periksa koneksi Anda lalu coba lagi.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) {
      node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, sending, session?.limitReached]);

  async function sendMessage(rawText?: string) {
    const text = (rawText ?? input).trim();
    if (!text || sending || session?.limitReached) return;

    setError('');
    setSending(true);
    setInput('');
    setMessages((current) => [...current, { role: 'user', content: text }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data?.limitReached && data?.session) {
          setSession(data.session);
          setError('');
        } else {
          setError(data?.error || 'Pertanyaan tidak dapat diproses.');
        }
        return;
      }

      setMessages((current) => [...current, data.message]);
      setSession(data.session);
    } catch {
      setError('Koneksi terputus. Silakan kirim ulang pertanyaan Anda.');
    } finally {
      setSending(false);
      textareaRef.current?.focus();
    }
  }

  async function resetSession() {
    setResetting(true);
    setError('');
    try {
      const response = await fetch('/api/session', { method: 'POST' });
      const data = await response.json();
      if (!response.ok) throw new Error('reset failed');
      setSession(data.session);
      setMessages([]);
      setInput('');
    } catch {
      setError('Sesi baru tidak dapat dibuat. Silakan muat ulang halaman.');
    } finally {
      setResetting(false);
    }
  }

  const turnsUsed = session?.turnsUsed ?? 0;
  const maxTurns = session?.maxTurns ?? 6;
  const limitReached = session?.limitReached ?? false;
  const remaining = Math.max(maxTurns - turnsUsed, 0);

  const lastUserMessage = [...messages].reverse().find((message) => message.role === 'user')?.content;
  const defaultDescription =
    session?.summary ||
    (lastUserMessage
      ? `${lastUserMessage}\n\nCatatan: uraian ini berasal dari sesi Advokat AI dan belum diverifikasi.`
      : '');

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="flex h-[640px] flex-col overflow-hidden border border-legal-900/12 bg-white shadow-legal-lg sm:h-[700px]">
        {/* Chat header */}
        <div className="border-b border-legal-900/10 bg-sand-50 px-5 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-gold-600/40 bg-white font-serif text-[13px] text-legal-900">
                AI
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-legal-900">Advokat AI Kusuma Nusantara</p>
                <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.14em] text-legal-700/55">
                  Orientasi hukum · Informasi umum
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.14em] text-legal-700/55">
                {limitReached ? 'Sesi selesai' : `${remaining} pertanyaan tersisa`}
              </p>
              <div className="mt-1.5 flex items-center justify-end gap-1" aria-hidden>
                {Array.from({ length: maxTurns }).map((_, index) => (
                  <span
                    key={index}
                    className={`h-1 w-4 ${index < turnsUsed ? 'bg-gold-600' : 'bg-legal-900/12'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="chat-scroll flex-1 overflow-y-auto bg-sand-50/60 px-4 py-5 sm:px-6" aria-live="polite">
          <div className="mx-auto max-w-2xl space-y-5">
            <div className="flex gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-gold-600/40 bg-white font-serif text-[10px] text-legal-900">
                KN
              </span>
              <div className="max-w-[92%] border border-legal-900/10 bg-white px-4 py-3.5 shadow-sm">
                <p className="text-[9.5px] uppercase tracking-[0.18em] text-gold-700">Advokat AI</p>
                <div className="mt-2">
                  <RichText content={GREETING} />
                </div>
                <div className="mt-3 flex items-start gap-2 border-t border-legal-900/10 pt-2.5 text-[10.5px] leading-relaxed text-legal-700/55">
                  <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
                  Informasi hukum umum, bukan nasihat hukum yang mengikat.
                </div>
              </div>
            </div>

            {loading && (
              <div className="flex items-center gap-2 pl-10 text-[12px] text-legal-700/55">
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                Memuat sesi…
              </div>
            )}

            {!loading && messages.length === 0 && (
              <div className="pl-10">
                <p className="text-[10px] uppercase tracking-[0.16em] text-legal-700/50">Contoh persoalan</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => sendMessage(suggestion)}
                      disabled={sending}
                      className="border border-legal-900/15 bg-white px-3 py-1.5 text-left text-[11.5px] text-legal-800/80 transition-colors hover:border-gold-600 hover:text-legal-900 disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) =>
              message.role === 'user' ? (
                <div key={`${message.role}-${index}`} className="flex justify-end">
                  <div className="max-w-[85%] bg-legal-900 px-4 py-3 text-[13px] leading-relaxed text-sand-50 shadow-sm">
                    <p className="whitespace-pre-line">{message.content}</p>
                  </div>
                </div>
              ) : (
                <div key={`${message.role}-${index}`} className="flex gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-gold-600/40 bg-white font-serif text-[10px] text-legal-900">
                    AI
                  </span>
                  <div className="max-w-[92%] border border-legal-900/10 bg-white px-4 py-3.5 shadow-sm">
                    <p className="text-[9.5px] uppercase tracking-[0.18em] text-gold-700">Advokat AI</p>
                    <div className="mt-2">
                      <RichText content={message.content} />
                    </div>
                    {message.references && <ReferenceList references={message.references} />}
                    <p className="mt-3 border-t border-legal-900/10 pt-2.5 text-[10px] leading-relaxed text-legal-700/50">
                      Informasi hukum umum. Bukan nasihat hukum yang mengikat.
                    </p>
                  </div>
                </div>
              )
            )}

            {sending && (
              <div className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-gold-600/40 bg-white font-serif text-[10px] text-legal-900">
                  AI
                </span>
                <div className="border border-legal-900/10 bg-white px-4 py-3">
                  <div className="flex items-center gap-2 text-[11.5px] text-legal-700/60">
                    <span className="flex gap-1" aria-hidden>
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold-600 [animation-delay:-0.2s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold-600 [animation-delay:-0.1s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold-600" />
                    </span>
                    Menelaah uraian Anda dan merujuk peraturan terkait…
                  </div>
                </div>
              </div>
            )}

            {limitReached && !sending && (
              <div className="border border-gold-600/50 bg-white p-5 shadow-legal">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" aria-hidden />
                  <div>
                    <p className="font-serif text-lg text-legal-900">Batas orientasi telah tercapai</p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-legal-800/70">
                      Percakapan Advokat AI dibatasi enam pertanyaan. Ringkasan di bawah dapat Anda
                      teruskan kepada advokat berizin kami untuk pembahasan lebih mendalam.
                    </p>
                  </div>
                </div>

                {session?.summary && (
                  <div className="mt-4 border border-legal-900/10 bg-sand-50 p-4">
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-legal-700/55">
                      Ringkasan perkara (belum diverifikasi)
                    </p>
                    <p className="mt-2 whitespace-pre-line text-[11.5px] leading-relaxed text-legal-800/75">
                      {session.summary}
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button type="button" onClick={() => setBookingOpen(true)} className="btn-gold flex-1">
                    Ajukan Jadwal Advokat
                  </button>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex-1 !border-legal-900/25"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden />
                    WhatsApp
                  </a>
                </div>
                <button
                  type="button"
                  onClick={resetSession}
                  disabled={resetting}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-legal-700/60 transition-colors hover:text-legal-900 disabled:opacity-50"
                >
                  <RefreshCw className={`h-3 w-3 ${resetting ? 'animate-spin' : ''}`} aria-hidden />
                  Mulai sesi baru
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Composer */}
        <div className="border-t border-legal-900/10 bg-white px-4 py-3.5 sm:px-6">
          {error && (
            <p className="mb-2 border-l-2 border-red-700 bg-red-50 px-3 py-2 text-[11.5px] text-red-800">
              {error}
            </p>
          )}

          {limitReached ? (
            <div className="flex flex-col items-start justify-between gap-3 border border-legal-900/10 bg-sand-50 px-4 py-3 sm:flex-row sm:items-center">
              <p className="text-[11.5px] leading-relaxed text-legal-700/65">
                Sesi orientasi telah berakhir. Lanjutkan pembahasan dengan advokat berizin.
              </p>
              <button type="button" onClick={() => setBookingOpen(true)} className="btn-primary shrink-0 !px-4 !py-2.5 !text-[11px]">
                Jadwalkan
              </button>
            </div>
          ) : (
            <div className="border border-legal-900/15 focus-within:border-gold-600">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                rows={2}
                maxLength={2000}
                disabled={loading || sending}
                placeholder="Ceritakan persoalan Anda. Sertakan kronologi singkat bila ada…"
                className="block w-full resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed text-legal-900 placeholder:text-legal-700/35 focus:outline-none disabled:opacity-60"
                aria-label="Tulis pertanyaan Anda"
              />
              <div className="flex items-center justify-between gap-3 border-t border-legal-900/10 px-3 py-2">
                <span className="text-[9.5px] leading-relaxed text-legal-700/45">
                  Enter untuk mengirim · Shift + Enter baris baru
                </span>
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || sending || loading}
                  className="inline-flex h-8 w-8 items-center justify-center bg-legal-900 text-sand-50 transition-colors hover:bg-legal-800 disabled:cursor-not-allowed disabled:bg-legal-900/25"
                  aria-label="Kirim pertanyaan"
                >
                  {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ArrowUp className="h-4 w-4" aria-hidden />}
                </button>
              </div>
            </div>
          )}

          <p className="mt-2 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-legal-700/50">
            <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
            Jawaban bersifat informasi hukum umum dan tidak menciptakan hubungan advokat–klien.{' '}
            <Link href="#disclaimer" className="underline decoration-legal-900/25 underline-offset-2 hover:text-legal-900">
              Selengkapnya
            </Link>
          </p>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <div className="border border-legal-900/10 bg-white p-5 shadow-legal">
          <p className="eyebrow">Batas & sifat jawaban</p>
          <p className="mt-3 text-[12.5px] leading-relaxed text-legal-800/75">
            Advokat AI memberi orientasi awal berdasarkan peraturan perundang-undangan. Ia tidak
            memeriksa dokumen, tidak mewawancarai saksi, dan tidak mewakili Anda di pengadilan.
          </p>
          <ul className="mt-4 space-y-2.5 text-[12px] leading-relaxed text-legal-800/70">
            <li className="flex gap-2">
              <span className="mt-[7px] h-1 w-1 shrink-0 bg-gold-600" aria-hidden />
              Maksimal 6 pertanyaan per sesi orientasi.
            </li>
            <li className="flex gap-2">
              <span className="mt-[7px] h-1 w-1 shrink-0 bg-gold-600" aria-hidden />
              Ringkasan dapat diteruskan kepada advokat.
            </li>
            <li className="flex gap-2">
              <span className="mt-[7px] h-1 w-1 shrink-0 bg-gold-600" aria-hidden />
              Jangan kirim dokumen rahasia melalui chat.
            </li>
          </ul>
        </div>

        <div className="border border-legal-900/10 bg-sand-100/80 p-5">
          <p className="eyebrow">Sebaiknya segera temui advokat</p>
          <ul className="mt-3 space-y-2 text-[12px] leading-relaxed text-legal-800/70">
            <li>Ada tenggat, panggilan, atau jadwal sidang.</li>
            <li>Anda atau keluarga sedang dalam penahanan.</li>
            <li>Akan menandatangani dokumen bernilai besar.</li>
            <li>Perkara menyangkut kebebasan, anak, atau tanah.</li>
          </ul>
        </div>

        <div className="border border-legal-900/10 bg-legal-950 p-5 text-sand-50">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gold-400">Advokat berizin</p>
          <p className="mt-3 font-serif text-xl leading-snug">Butuh penilaian yang mengikat?</p>
          <p className="mt-2 text-[12px] leading-relaxed text-sand-100/55">
            Tim advokat kami dapat memeriksa dokumen dan memberikan nasihat hukum secara langsung.
          </p>
          <button type="button" onClick={() => setBookingOpen(true)} className="btn-gold mt-4 w-full !py-3">
            Ajukan Jadwal
          </button>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 border border-white/20 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-sand-50 transition-colors hover:bg-white/5"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            WhatsApp Kantor
          </a>
        </div>

        <p className="px-1 text-[10px] leading-relaxed text-legal-700/50">
          Percakapan disimpan untuk kelanjutan konsultasi dan tidak dipublikasikan. Baca{' '}
          <Link href="/kebijakan-privasi" className="underline decoration-legal-900/25 underline-offset-2 hover:text-legal-900">
            kebijakan privasi
          </Link>
          .
        </p>
      </aside>

      <AppointmentDialog
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        sessionId={session?.sessionId}
        defaultArea={defaultAreaFor(session?.intake?.legalArea)}
        defaultDescription={defaultDescription}
        source="advokat-ai"
      />
    </div>
  );
}
