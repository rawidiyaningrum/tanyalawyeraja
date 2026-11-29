import Link from 'next/link';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { TEAM } from '@/lib/constants';

export const metadata = {
  title: 'Tim Advokat',
  description:
    'Tim advokat Kusuma Nusantara Law Office di Jakarta Selatan: advokat berizin yang menangani korporasi, sengketa, ketenagakerjaan, keluarga, dan properti.',
};

export default function AdvokatPage() {
  return (
    <div>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <p className="eyebrow">Tim Advokat</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
            Orang-orang yang menangani perkara Anda.
          </h1>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.9] text-legal-800/75">
            Setiap perkara ditangani oleh advokat berizin dengan dukungan tim yang terkoordinasi.
            Kami menjaga jumlah perkara agar perhatian terhadap setiap klien tetap memadai.
          </p>
        </div>
      </section>

      <section className="container-legal py-14 lg:py-20">
        <div className="grid gap-4 md:grid-cols-2">
          {TEAM.map((person) => (
            <article key={person.name} className="border border-legal-900/10 bg-white/80 p-7 shadow-legal sm:p-8">
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-gold-600/40 bg-sand-50">
                  <span className="font-serif text-lg tracking-[0.08em] text-legal-900">{person.initials}</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-legal-900">{person.name}</h2>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-gold-700">{person.role}</p>
                  <p className="mt-2 text-[12.5px] text-legal-700/70">{person.focus}</p>
                </div>
              </div>
              <p className="mt-5 text-[13.5px] leading-relaxed text-legal-800/75">{person.bio}</p>
              <div className="mt-5 flex items-center gap-2 border-t border-legal-900/10 pt-4 text-[11px] uppercase tracking-[0.12em] text-legal-700/60">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-700" aria-hidden />
                {person.bar}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border border-legal-900/10 bg-white/70 p-7 sm:p-8">
            <h2 className="font-serif text-2xl text-legal-900">Bagaimana kami bekerja</h2>
            <div className="mt-5 space-y-4 text-[13.5px] leading-relaxed text-legal-800/75">
              <p>
                Pada pertemuan pertama, kami mendengarkan keadaan Anda dan memeriksa dokumen yang
                tersedia. Dari situ kami menyampaikan penilaian awal, kemungkinan jalur penyelesaian,
                serta perkiraan waktu dan biaya.
              </p>
              <p>
                Kami tidak menerima penugasan yang bertentangan dengan kepentingan klien lain, dan
                kami sampaikan sejak awal bila perkara memerlukan keahlian di luar kompetensi kami.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between border border-legal-900/10 bg-legal-950 p-7 text-sand-50 sm:p-8">
            <div>
              <p className="eyebrow !text-gold-400">Konsultasi langsung</p>
              <p className="mt-3 font-serif text-2xl leading-snug">
                Diskusikan perkara dengan advokat berizin.
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-sand-100/60">
                Konsultasi awal dapat dilakukan di kantor Jakarta Selatan, secara daring, atau
                melalui telepon dengan perjanjian terlebih dahulu.
              </p>
            </div>
            <Link href="/kontak" className="btn-gold mt-6 w-full">
              Ajukan Jadwal
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
