import Link from 'next/link';
import { FIRM } from '@/lib/constants';

export const metadata = {
  title: 'Kebijakan Privasi',
  description:
    'Kebijakan privasi Kusuma Nusantara Law Office mengenai pengelolaan data percakapan Advokat AI, formulir jadwal konsultasi, dan hak subjek data.',
};

export default function PrivacyPage() {
  return (
    <div>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <p className="eyebrow">Kebijakan Privasi</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
            Data Anda, dengan batas yang jelas.
          </h1>
          <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-legal-700/55">
            Terakhir diperbarui: 1 Oktober 2026
          </p>
        </div>
      </section>

      <section className="container-legal py-14">
        <div className="prose-legal max-w-3xl">
          <h2 className="font-serif text-2xl text-legal-900">1. Ruang lingkup</h2>
          <p>
            Kebijakan ini menjelaskan bagaimana {FIRM.legalName} mengelola data pribadi yang Anda
            berikan melalui situs, fitur Advokat AI, dan formulir permohonan jadwal. Kebijakan ini
            tidak menggantikan perjanjian penanganan perkara yang disepakati secara terpisah.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">2. Data yang kami kelola</h2>
          <p>Data yang dapat kami terima meliputi:</p>
          <ul className="mb-5 list-disc space-y-2 pl-5">
            <li>Nama, nomor telepon, dan alamat email yang Anda isi pada formulir jadwal.</li>
            <li>Bidang hukum, uraian perkara, tanggal, dan metode konsultasi yang Anda pilih.</li>
            <li>Isi percakapan dengan Advokat AI, termasuk pertanyaan dan ringkasan yang dihasilkan.</li>
            <li>Data teknis terbatas yang diperlukan untuk keamanan layanan, seperti alamat IP dan waktu akses.</li>
          </ul>
          <p>
            Kami tidak meminta nomor identitas, nomor rekening, atau dokumen rahasia melalui fitur
            Advokat AI. Mohon tidak mengirimkan dokumen tersebut melalui chat atau formulir.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">3. Tujuan penggunaan</h2>
          <p>
            Data digunakan untuk menyediakan orientasi hukum, menghubungi Anda mengenai permohonan
            jadwal, menjaga keamanan layanan, dan meningkatkan kualitas jawaban secara agregat.
            Kami tidak menjual data pribadi kepada pihak lain.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">4. Dasar pemrosesan</h2>
          <p>
            Pemrosesan dilakukan atas dasar persetujuan Anda ketika mengirim pertanyaan atau
            formulir, pelaksanaan langkah sebelum perjanjian, serta kepentingan sah kami dalam
            menjaga dan meningkatkan layanan. Anda dapat menarik persetujuan untuk pemrosesan
            tertentu, dengan catatan hal itu dapat memengaruhi kemampuan kami melanjutkan layanan.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">5. Penyimpanan dan retensi</h2>
          <p>
            Percakapan Advokat AI dan data formulir disimpan dalam basis data kami untuk keperluan
            kelanjutan konsultasi. Kami menyimpan data selama diperlukan untuk tujuan tersebut atau
            selama diwajibkan oleh ketentuan yang berlaku, lalu menghapus atau menganonimkannya.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">6. Pihak yang terlibat</h2>
          <p>
            Untuk menjalankan layanan, kami dapat menggunakan penyedia infrastruktur dan pemrosesan
            bahasa. Akses dibatasi pada pihak yang memerlukan dan terikat kewajiban kerahasiaan.
            Bila Anda meneruskan perkara kepada advokat kami, kerahasiaan komunikasi tunduk pada
            kode etik advokat dan perjanjian penanganan perkara.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">7. Hak Anda</h2>
          <p>
            Sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda berhak memperoleh
            informasi, mengakses, memperbaiki, menghapus, membatasi, atau menarik persetujuan atas
            pemrosesan data pribadi Anda. Permintaan dapat disampaikan ke{' '}
            <a href={`mailto:${FIRM.email}`} className="underline decoration-gold-600/50 underline-offset-2">
              {FIRM.email}
            </a>
            . Kami dapat meminta verifikasi identitas sebelum menindaklanjuti permintaan.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">8. Keamanan</h2>
          <p>
            Kami menerapkan pembatasan akses, pencatatan, dan langkah teknis yang wajar untuk
            melindungi data. Namun, tidak ada sistem yang sepenuhnya bebas risiko. Bila terjadi
            insiden yang memengaruhi data pribadi Anda, kami akan menindaklanjuti sesuai ketentuan
            yang berlaku.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">9. Perubahan</h2>
          <p>
            Kebijakan ini dapat diperbarui. Versi terbaru akan ditampilkan pada halaman ini beserta
            tanggal pembaruan.
          </p>

          <div className="mt-10 border-l-2 border-gold-600 bg-sand-100/70 px-5 py-4">
            <p className="text-[12.5px] leading-relaxed text-legal-800/70">
              Pertanyaan mengenai kebijakan ini dapat disampaikan kepada kami di {FIRM.email} atau
              melalui halaman <Link href="/kontak" className="underline decoration-gold-600/50 underline-offset-2">kontak</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
