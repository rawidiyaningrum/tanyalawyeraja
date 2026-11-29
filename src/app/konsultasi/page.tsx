import Link from 'next/link';
import { ShieldCheck, Phone, ArrowUpRight } from 'lucide-react';
import { ChatInterface } from '@/components/chat/chat-interface';
import { AI_DISCLAIMER_FULL, FAQS, FIRM, WHATSAPP_LINK } from '@/lib/constants';

export const metadata = {
  title: 'Advokat AI & Konsultasi',
  description:
    'Mulai orientasi hukum dengan Advokat AI Kusuma Nusantara, lalu lanjutkan konsultasi dengan advokat berizin di Jakarta Selatan. Jawaban AI bersifat informasi, bukan nasihat hukum yang mengikat.',
};

export default function KonsultasiPage() {
  return (
    <div>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-10 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow">Advokat AI · Konsultasi</p>
              <h1 className="mt-4 font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
                Mulai dari kejelasan, sebelum mengambil langkah.
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-legal-800/75">
                Ceritakan persoalan Anda. Advokat AI akan memetakan isu, merujuk peraturan resmi yang
                relevan, dan menyampaikan gambaran awal. Bila perkara memerlukan penilaian mendalam,
                lanjutkan dengan advokat berizin kami.
              </p>
            </div>
            <div className="border border-gold-600/40 bg-white/70 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-legal-900">
                    Perhatikan batasnya
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-legal-800/70">
                    Seluruh jawaban AI adalah informasi hukum umum, bukan nasihat hukum yang
                    mengikat. Penggunaan fitur ini tidak menciptakan hubungan advokat–klien.
                  </p>
                  <Link href="#disclaimer" className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-gold-800 underline decoration-gold-700/30 underline-offset-2 hover:text-legal-900">
                    Disclaimer lengkap
                    <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-legal py-8 lg:py-10">
        <ChatInterface />
      </section>

      <section id="disclaimer" className="scroll-mt-28 border-y border-legal-900/10 bg-sand-100/70">
        <div className="container-legal py-14 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow">Disclaimer</p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.16] text-legal-900 sm:text-[34px]">
                Informasi, bukan nasihat hukum yang mengikat.
              </h2>
              <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-legal-800/70">
                Kami memilih menyatakan batas ini secara terbuka agar Anda dapat menilai dengan
                jernih kapan bantuan AI cukup dan kapan Anda memerlukan advokat.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Phone className="h-3.5 w-3.5" aria-hidden />
                  Hubungi Advokat
                </a>
                <Link href="/kontak" className="btn-outline">
                  Ajukan Jadwal
                </Link>
              </div>
            </div>
            <div className="space-y-5">
              {AI_DISCLAIMER_FULL.map((paragraph, index) => (
                <div key={index} className="border-l-2 border-gold-600/60 pl-5">
                  <p className="text-[13.5px] leading-[1.85] text-legal-800/80">{paragraph}</p>
                </div>
              ))}
              <p className="text-[11.5px] leading-relaxed text-legal-700/55">
                Dengan menggunakan fitur Advokat AI, Anda menyatakan telah membaca dan memahami
                batasan di atas. Untuk nasihat hukum yang mengikat, diperlukan perikatan tertulis
                dengan {FIRM.legalName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-legal py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Pertanyaan umum</p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.16] text-legal-900 sm:text-[34px]">
              Sebelum Anda mulai.
            </h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-legal-800/70">
              Bila ada hal yang belum terjawab, tim kami dapat dihubungi pada hari dan jam kerja.
            </p>
          </div>
          <div className="divide-y divide-legal-900/10 border-t border-legal-900/10">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[14px] font-medium text-legal-900 marker:hidden">
                  {faq.q}
                  <span className="mt-0.5 text-gold-700 transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-legal-800/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
