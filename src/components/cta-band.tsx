import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { FIRM, WHATSAPP_LINK } from '@/lib/constants';

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-legal-900">
      <div className="absolute inset-0 opacity-[0.06]" aria-hidden>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-lines" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-lines)" />
        </svg>
      </div>
      <div className="container-legal relative py-16 lg:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow !text-gold-400">Langkah berikutnya</p>
            <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-[1.15] text-sand-50 sm:text-4xl lg:text-[42px]">
              Setiap perkara yang baik dimulai dari percakapan yang jujur.
            </h2>
            <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-sand-100/60">
              Sampaikan keadaan Anda melalui Advokat AI, atau langsung berbicara dengan tim kami.
              Tidak perlu menyiapkan istilah hukum — cukup ceritakan apa yang terjadi.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/konsultasi" className="btn-gold w-full">
              Mulai Konsultasi AI
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-sand-50 transition-colors hover:border-white/50 hover:bg-white/5">
              <Phone className="h-3.5 w-3.5" aria-hidden />
              WhatsApp Kantor
            </a>
            <p className="text-center text-[11px] text-sand-100/35">
              {FIRM.phone} · Senin – Jumat, 09.00 – 18.00 WIB
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
