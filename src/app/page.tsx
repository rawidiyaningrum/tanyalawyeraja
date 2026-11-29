import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { FIRM, STATS, PRACTICE_AREAS, PROCESS } from '@/lib/constants';
import { ConsultationPreview } from '@/components/consultation-preview';
import { CtaBand } from '@/components/cta-band';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-legal-900/10">
        <div className="absolute inset-0 bg-gradient-to-br from-sand-50 via-sand-50 to-sand-100" aria-hidden />
        <div className="container-legal relative grid gap-12 pb-16 pt-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:pb-24 lg:pt-16">
          <div>
            <p className="eyebrow">Kantor Hukum · Jakarta Selatan</p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.12] text-legal-900 sm:text-5xl lg:text-[58px] lg:leading-[1.07]">
              Tegas pada prinsip.
              <br />
              <span className="text-gold-700">Manusiawi</span> dalam cara.
            </h1>
            <p className="mt-6 max-w-xl text-[15.5px] leading-[1.9] text-legal-800/75">
              {FIRM.legalName} mendampingi perusahaan, keluarga pemilik usaha, dan perseorangan
              dalam perkara yang menentukan. Kami mulai dari mendengarkan, lalu bekerja dengan
              dokumen, peraturan, dan strategi yang dapat dipertanggungjawabkan.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/konsultasi" className="btn-primary">
                Mulai Konsultasi AI
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/kontak" className="btn-outline">
                Temui Advokat
              </Link>
            </div>
            <p className="mt-4 flex items-start gap-2 text-[11.5px] leading-relaxed text-legal-700/60">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700" aria-hidden />
              Advokat AI memberikan informasi hukum umum, bukan nasihat hukum yang mengikat.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-legal-900/10 pt-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl text-legal-900 sm:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-[10.5px] uppercase tracking-[0.16em] text-legal-700/65">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pl-6">
            <div className="relative bg-legal-950 p-8 text-sand-50 shadow-legal-lg sm:p-10">
              <div className="pointer-events-none absolute inset-4 border border-white/10" aria-hidden />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.32em] text-gold-400">Sejak 2011</p>
                  <span className="h-8 w-8 border border-gold-500/40" aria-hidden>
                    <span className="flex h-full w-full items-center justify-center font-serif text-[13px] text-gold-300">K</span>
                  </span>
                </div>
                <div className="mt-10 h-px w-12 bg-gold-500" />
                <blockquote className="mt-8 font-serif text-[26px] leading-[1.35] text-sand-50 sm:text-[28px]">
                  Ketenangan klien lahir dari kerja yang tertib, bukan dari janji yang besar.
                </blockquote>
                <p className="mt-6 text-[12px] uppercase tracking-[0.14em] text-sand-100/50">
                  Raden Aryo Kusuma · Founding Partner
                </p>
                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-5 text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-sand-100/55">
                  <span>Advokat berizin<br />PERADI</span>
                  <span>Berbasis di<br />Jakarta Selatan</span>
                  <span>Kerahasiaan<br />klien</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <ConsultationPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-legal py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="eyebrow">Pendekatan kami</p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.16] text-legal-900 sm:text-4xl">
              Hukum yang ditangani dengan kepala dingin.
            </h2>
            <p className="mt-5 max-w-lg text-[14.5px] leading-relaxed text-legal-800/75">
              Kami bekerja dengan ritme yang tenang: mendengarkan dengan seksama, membaca berkas
              secara teliti, menyampaikan posisi dengan lugas, dan menjaga komunikasi agar klien
              tidak dibingungkan oleh istilah.
            </p>
            <Link href="/profil" className="link-underline mt-7">
              Profil kantor
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: 'Tegas pada prinsip',
                body: 'Kami menyampaikan posisi hukum apa adanya, termasuk risiko yang tidak nyaman didengar. Kejelasan lebih berharga daripada janji manis.',
              },
              {
                title: 'Manusiawi dalam cara',
                body: 'Di balik setiap berkas ada keluarga, pekerjaan, dan masa depan. Kami menyesuaikan bahasa dan ritme kerja dengan keadaan klien.',
              },
              {
                title: 'Rahasia yang dijaga',
                body: 'Kerahasiaan bukan slogan. Akses berkas dibatasi, komunikasi diatur, dan setiap anggota terikat kode etik advokat.',
              },
              {
                title: 'Fokus pada solusi',
                body: 'Kami menilai litigasi, non-litigasi, dan mediasi secara realistis, lalu memilih jalur yang paling sesuai dengan tujuan klien.',
              },
            ].map((item) => (
              <article key={item.title} className="border border-legal-900/10 bg-white/70 p-6 shadow-legal">
                <div className="rule-gold" />
                <h3 className="mt-4 font-serif text-xl text-legal-900">{item.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-legal-800/75">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Practice areas */}
      <section className="border-y border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-16 lg:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Bidang praktik</p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.16] text-legal-900 sm:text-4xl">
                Pendampingan yang terarah pada inti persoalan.
              </h2>
              <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-legal-800/75">
                Kami fokus pada bidang yang kerap menentukan keputusan strategis — mulai dari
                transaksi korporasi hingga penyelesaian sengketa yang sensitif.
              </p>
            </div>
            <Link href="/praktik" className="link-underline self-start md:self-auto">
              Semua bidang praktik
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/praktik#${area.slug}`}
                className="group flex flex-col border border-legal-900/10 bg-white/80 p-6 shadow-legal transition-shadow hover:shadow-legal-lg"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-xl text-legal-900">{area.title}</h3>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gold-700 transition-transform group-hover:translate-x-1" aria-hidden />
                </div>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-legal-800/75">
                  {area.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {area.points.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="inline-flex border border-legal-900/10 px-2.5 py-1 text-[10.5px] uppercase tracking-[0.1em] text-legal-700/65"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI section */}
      <section className="bg-legal-950">
        <div className="container-legal py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow !text-gold-400">Advokat AI Kusuma Nusantara</p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.16] text-sand-50 sm:text-4xl">
                Orientasi hukum sebelum diskusi langsung dengan advokat.
              </h2>
              <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-sand-100/60">
                Fitur ini membantu Anda memetakan persoalan, mengenali dasar peraturan yang
                relevan, dan memahami langkah awal yang lazim dipertimbangkan. Setiap jawaban
                bersifat informasi hukum umum, bukan nasihat hukum yang mengikat.
              </p>

              <ol className="mt-8 space-y-5">
                {PROCESS.map((item) => (
                  <li key={item.step} className="flex gap-4 border-t border-white/10 pt-4">
                    <span className="font-serif text-[13px] text-gold-500">{item.step}</span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-sand-50">{item.title}</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-sand-100/50">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/konsultasi" className="btn-gold">
                  Mulai Konsultasi AI
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/konsultasi#disclaimer"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-sand-50 transition-colors hover:border-white/50 hover:bg-white/5"
                >
                  Baca Disclaimer
                </Link>
              </div>
            </div>

            <div className="border border-white/12 bg-white/[0.03] p-7 sm:p-8">
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold-400">Batasan yang kami jaga</p>
              <h3 className="mt-4 font-serif text-2xl leading-snug text-sand-50">
                Informasi yang jujur, dengan batas yang jelas.
              </h3>
              <div className="mt-6 space-y-4 text-[13px] leading-relaxed text-sand-100/60">
                <p>
                  <strong className="font-semibold text-sand-50">Bukan nasihat mengikat.</strong>{' '}
                  Jawaban Advokat AI tidak menciptakan hubungan advokat–klien dan tidak dapat
                  dijadikan dasar tunggal untuk mengambil tindakan hukum.
                </p>
                <p>
                  <strong className="font-semibold text-sand-50">Batas percakapan.</strong>{' '}
                  Orientasi dibatasi enam pertanyaan agar tetap fokus. Setelah itu, Anda dapat
                  meneruskan ringkasan kepada advokat kami.
                </p>
                <p>
                  <strong className="font-semibold text-sand-50">Rujukan resmi.</strong>{' '}
                  Penalaran dipetakan terhadap peraturan perundang-undangan Indonesia, dengan
                  rujukan nama peraturan dan pasal yang dapat Anda periksa kembali.
                </p>
              </div>
              <div className="mt-7 border-t border-white/10 pt-4">
                <p className="text-[11px] leading-relaxed text-sand-100/40">
                  Untuk penilaian perkara yang mengikat, diperlukan advokat berizin yang memeriksa
                  fakta dan dokumen Anda secara langsung.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="container-legal py-16 lg:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Wawasan</p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.16] text-legal-900 sm:text-4xl">
              Catatan hukum yang dapat dibaca tanpa tergesa.
            </h2>
          </div>
          <Link href="/wawasan" className="link-underline self-start md:self-auto">
            Semua tulisan
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              slug: 'memahami-phk-dan-pesangon',
              category: 'Ketenagakerjaan',
              title: 'Memahami PHK dan perhitungan pesangon setelah UU Cipta Kerja',
              excerpt: 'Pemutusan hubungan kerja jarang sesederhana surat pemberitahuan. Ada prosedur, alasan, dan hak yang harus dihitung.',
            },
            {
              slug: 'klausula-baku-dalam-kontrak',
              category: 'Kontrak & Konsumen',
              title: 'Klausula baku yang sering luput diperiksa dalam kontrak konsumen',
              excerpt: 'Tidak semua klausula baku dilarang. Yang menjadi persoalan adalah klausula yang memindahkan risiko secara tidak seimbang.',
            },
            {
              slug: 'perlindungan-data-pribadi-2026',
              category: 'Data & Teknologi',
              title: 'Langkah praktis menyiapkan organisasi menghadapi UU PDP',
              excerpt: 'Kepatuhan data pribadi bukan proyek sekali jadi. Ia menuntut pemetaan data, peran yang jelas, dan kesiapan merespons insiden.',
            },
          ].map((article) => (
            <Link
              key={article.slug}
              href={`/wawasan/${article.slug}`}
              className="group flex flex-col border-t border-legal-900/15 pt-5"
            >
              <p className="text-[10.5px] uppercase tracking-[0.16em] text-gold-700">{article.category}</p>
              <h3 className="mt-3 font-serif text-[21px] leading-snug text-legal-900 transition-colors group-hover:text-gold-800">
                {article.title}
              </h3>
              <p className="mt-3 flex-1 text-[13px] leading-relaxed text-legal-800/70">{article.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-legal-900">
                Baca
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
