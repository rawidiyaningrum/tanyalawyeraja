import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHTS } from '@/lib/constants';

export const metadata = {
  title: 'Wawasan Hukum',
  description:
    'Catatan hukum dari Kusuma Nusantara Law Office mengenai ketenagakerjaan, kontrak, perlindungan data, properti, dan topik terkait.',
};

export default function WawasanPage() {
  return (
    <div>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <p className="eyebrow">Wawasan</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
            Catatan hukum yang dapat dibaca tanpa tergesa.
          </h1>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.9] text-legal-800/75">
            Tulisan singkat mengenai persoalan yang sering muncul dalam praktik. Bersifat informasi
            umum, bukan nasihat hukum untuk perkara tertentu.
          </p>
        </div>
      </section>

      <section className="container-legal py-14 lg:py-20">
        <div className="divide-y divide-legal-900/10">
          {INSIGHTS.map((article) => (
            <article key={article.slug} className="grid gap-5 py-8 first:pt-0 lg:grid-cols-[0.28fr_0.72fr]">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-gold-700">{article.category}</p>
                <p className="mt-2 text-[11.5px] text-legal-700/55">
                  {article.date} · {article.readingTime}
                </p>
              </div>
              <div>
                <h2 className="font-serif text-2xl leading-snug text-legal-900 sm:text-[27px]">
                  <Link href={`/wawasan/${article.slug}`} className="transition-colors hover:text-gold-800">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-legal-800/75">
                  {article.excerpt}
                </p>
                <Link href={`/wawasan/${article.slug}`} className="link-underline mt-4">
                  Baca tulisan
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
