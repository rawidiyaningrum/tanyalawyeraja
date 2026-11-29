import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { INSIGHTS } from '@/lib/constants';

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = INSIGHTS.find((item) => item.slug === params.slug);
  if (!article) return { title: 'Tulisan tidak ditemukan' };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = INSIGHTS.find((item) => item.slug === params.slug);
  if (!article) notFound();

  const related = INSIGHTS.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <article>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <Link href="/wawasan" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-legal-700/70 transition-colors hover:text-legal-900">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Wawasan
          </Link>
          <p className="eyebrow mt-6">{article.category}</p>
          <h1 className="mt-4 max-w-4xl font-serif text-3xl leading-[1.18] text-legal-900 sm:text-4xl lg:text-[46px]">
            {article.title}
          </h1>
          <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-legal-700/55">
            {article.date} · {article.readingTime}
          </p>
        </div>
      </section>

      <section className="container-legal py-14">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_0.28fr]">
          <div>
            <div className="prose-legal max-w-2xl">
              {article.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 max-w-2xl border-l-2 border-gold-600 bg-sand-100/70 px-5 py-4">
              <p className="text-[12.5px] leading-relaxed text-legal-800/70">
                Tulisan ini merupakan informasi hukum umum dan tidak menggantikan nasihat advokat
                atas perkara tertentu. Untuk penilaian yang mengikat, konsultasikan keadaan Anda
                dengan advokat berizin.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/konsultasi" className="btn-primary">
                Diskusikan dengan Advokat AI
              </Link>
              <Link href="/kontak" className="btn-outline">
                Jadwalkan Konsultasi
              </Link>
            </div>
          </div>

          <aside className="lg:border-l lg:border-legal-900/10 lg:pl-8">
            <p className="eyebrow">Tulisan lain</p>
            <div className="mt-5 space-y-6">
              {related.map((item) => (
                <div key={item.slug}>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-gold-700">{item.category}</p>
                  <Link href={`/wawasan/${item.slug}`} className="mt-2 block font-serif text-lg leading-snug text-legal-900 transition-colors hover:text-gold-800">
                    {item.title}
                  </Link>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
}
