import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRACTICE_AREAS } from '@/lib/constants';

export const metadata = {
  title: 'Bidang Praktik',
  description:
    'Bidang praktik Kusuma Nusantara Law Office: korporasi dan investasi, sengketa dan litigasi, ketenagakerjaan, keluarga dan waris, properti dan pertanahan, serta data dan teknologi.',
};

export default function PraktikPage() {
  return (
    <div>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <p className="eyebrow">Bidang Praktik</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
            Keahlian yang diarahkan pada keputusan, bukan sekadar pendapat.
          </h1>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.9] text-legal-800/75">
            Kami menangani persoalan yang membutuhkan keseimbangan antara ketelitian hukum dan
            pemahaman atas keadaan klien. Berikut bidang yang menjadi fokus kami.
          </p>
        </div>
      </section>

      <section className="container-legal py-14 lg:py-20">
        <div className="space-y-4">
          {PRACTICE_AREAS.map((area, index) => (
            <article
              key={area.slug}
              id={area.slug}
              className="scroll-mt-32 border border-legal-900/10 bg-white/80 p-7 shadow-legal sm:p-9"
            >
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-[13px] text-gold-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-serif text-2xl text-legal-900 sm:text-3xl">{area.title}</h2>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-legal-800/75">{area.summary}</p>
                  <Link href="/kontak" className="link-underline mt-6">
                    Diskusikan perkara
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {area.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2.5 border-t border-legal-900/10 pt-3 text-[13px] leading-relaxed text-legal-800/75"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700" aria-hidden />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 border border-legal-900/10 bg-sand-100/70 p-7 sm:p-9">
          <p className="eyebrow">Catatan</p>
          <p className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-legal-800/75">
            Daftar di atas tidak bersifat tertutup. Bila persoalan Anda berada di luar bidang
            tersebut, kami akan menilai apakah dapat ditangani langsung atau perlu dirujuk kepada
            rekan yang tepat. Advokat AI juga hanya memberikan orientasi awal, bukan penilaian
            perkara.
          </p>
        </div>
      </section>
    </div>
  );
}
