'use client';

import { useEffect, useState } from 'react';
import { X, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { PRACTICE_AREAS } from '@/lib/constants';

interface AppointmentFormProps {
  sessionId?: string;
  defaultArea?: string;
  defaultDescription?: string;
  source?: string;
}

const METHODS = [
  { value: 'office_meeting', label: 'Pertemuan di kantor Jakarta Selatan' },
  { value: 'video_call', label: 'Panggilan video' },
  { value: 'phone_call', label: 'Panggilan telepon' },
];

export function AppointmentForm({
  sessionId,
  defaultArea,
  defaultDescription,
  source,
}: AppointmentFormProps) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [legalArea, setLegalArea] = useState(defaultArea || PRACTICE_AREAS[0].title);
  const [preferredMethod, setPreferredMethod] = useState('office_meeting');
  const [preferredDate, setPreferredDate] = useState('');
  const [caseDescription, setCaseDescription] = useState(defaultDescription || '');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState<string | number | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('sending');
    setError('');

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phoneNumber,
          email,
          legalArea,
          caseDescription,
          preferredDate,
          preferredMethod,
          sessionId,
          source,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.error || 'Permohonan tidak dapat diproses.');
        setStatus('error');
        return;
      }

      setReference(data.reference ?? null);
      setStatus('success');
    } catch {
      setError('Koneksi terputus. Silakan coba lagi.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="px-2 py-10 text-center sm:px-6">
        <CheckCircle2 className="mx-auto h-10 w-10 text-gold-700" aria-hidden />
        <h3 className="mt-4 font-serif text-2xl text-legal-900">Permohonan diterima</h3>
        <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-legal-800/75">
          Tim kami akan menghubungi Anda pada hari kerja berikutnya untuk mengonfirmasi waktu dan
          metode konsultasi.
        </p>
        {reference !== null && (
          <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-legal-700/60">
            Nomor rujukan: {String(reference)}
          </p>
        )}
        <p className="mx-auto mt-5 max-w-md text-[11.5px] leading-relaxed text-legal-700/60">
          Pengajuan jadwal tidak dengan sendirinya menciptakan hubungan advokat–klien. Hubungan
          tersebut terbentuk setelah perjanjian tertulis disepakati.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70">Nama lengkap *</span>
          <input
            required
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className="mt-2 w-full border border-legal-900/15 bg-white px-3.5 py-2.5 text-[14px] text-legal-900 placeholder:text-legal-700/35 focus:border-gold-600 focus:outline-none"
            placeholder="Nama sesuai identitas"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70">Nomor telepon *</span>
          <input
            required
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
            inputMode="tel"
            className="mt-2 w-full border border-legal-900/15 bg-white px-3.5 py-2.5 text-[14px] text-legal-900 placeholder:text-legal-700/35 focus:border-gold-600 focus:outline-none"
            placeholder="08xx xxxx xxxx"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full border border-legal-900/15 bg-white px-3.5 py-2.5 text-[14px] text-legal-900 placeholder:text-legal-700/35 focus:border-gold-600 focus:outline-none"
            placeholder="nama@email.com"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70">Bidang hukum *</span>
          <select
            value={legalArea}
            onChange={(event) => setLegalArea(event.target.value)}
            className="mt-2 w-full border border-legal-900/15 bg-white px-3.5 py-2.5 text-[14px] text-legal-900 focus:border-gold-600 focus:outline-none"
          >
            {PRACTICE_AREAS.map((area) => (
              <option key={area.slug} value={area.title}>{area.title}</option>
            ))}
            <option value="Lainnya">Lainnya</option>
          </select>
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70">Metode konsultasi</span>
          <select
            value={preferredMethod}
            onChange={(event) => setPreferredMethod(event.target.value)}
            className="mt-2 w-full border border-legal-900/15 bg-white px-3.5 py-2.5 text-[14px] text-legal-900 focus:border-gold-600 focus:outline-none"
          >
            {METHODS.map((method) => (
              <option key={method.value} value={method.value}>{method.label}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70">Tanggal yang diinginkan</span>
          <input
            type="date"
            value={preferredDate}
            onChange={(event) => setPreferredDate(event.target.value)}
            className="mt-2 w-full border border-legal-900/15 bg-white px-3.5 py-2.5 text-[14px] text-legal-900 focus:border-gold-600 focus:outline-none"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70">Uraian perkara *</span>
        <textarea
          required
          rows={5}
          value={caseDescription}
          onChange={(event) => setCaseDescription(event.target.value)}
          className="mt-2 w-full resize-y border border-legal-900/15 bg-white px-3.5 py-3 text-[14px] leading-relaxed text-legal-900 placeholder:text-legal-700/35 focus:border-gold-600 focus:outline-none"
          placeholder="Ceritakan kronologi singkat, pihak yang terlibat, dan hal yang ingin Anda selesaikan."
        />
      </label>

      {error && (
        <p className="mt-3 border-l-2 border-red-700 bg-red-50 px-3 py-2 text-[12.5px] text-red-800">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[10.5px] leading-relaxed text-legal-700/55">
          Data hanya digunakan untuk menghubungi Anda mengenai permohonan ini. Jangan mengirimkan
          dokumen rahasia melalui formulir ini.
        </p>
        <button type="submit" disabled={status === 'sending'} className="btn-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-60">
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Mengirim
            </>
          ) : (
            <>
              Kirim Permohonan
              <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

interface AppointmentDialogProps {
  open: boolean;
  onClose: () => void;
  sessionId?: string;
  defaultArea?: string;
  defaultDescription?: string;
  source?: string;
}

export function AppointmentDialog({
  open,
  onClose,
  sessionId,
  defaultArea,
  defaultDescription,
  source,
}: AppointmentDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-legal-950/70 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Ajukan jadwal konsultasi">
      <button type="button" className="absolute inset-0 h-full w-full cursor-default" onClick={onClose} aria-label="Tutup" tabIndex={-1} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-sand-50 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-legal-900/10 bg-sand-50 px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow">Konsultasi langsung</p>
            <h2 className="mt-2 font-serif text-2xl text-legal-900">Ajukan jadwal dengan advokat</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center border border-legal-900/15 text-legal-800 transition-colors hover:bg-legal-900 hover:text-white"
            aria-label="Tutup formulir"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-6 py-6 sm:px-8">
          <AppointmentForm
            sessionId={sessionId}
            defaultArea={defaultArea}
            defaultDescription={defaultDescription}
            source={source}
          />
        </div>
        <div className="border-t border-legal-900/10 px-6 py-4 sm:px-8">
          <button type="button" onClick={onClose} className="text-[11px] font-semibold uppercase tracking-[0.12em] text-legal-700/60 transition-colors hover:text-legal-900">
            Tutup formulir
          </button>
        </div>
      </div>
    </div>
  );
}
