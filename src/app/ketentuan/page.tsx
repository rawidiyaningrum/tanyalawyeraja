import Link from 'next/link';
import { FIRM } from '@/lib/constants';

export const metadata = {
  title: 'Ketentuan Penggunaan',
  description:
    'Ketentuan penggunaan situs dan fitur Advokat AI Kusuma Nusantara Law Office, termasuk batas informasi hukum dan tidak adanya hubungan advokat–klien.',
};

export default function TermsPage() {
  return (
    <div>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <p className="eyebrow">Ketentuan Penggunaan</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
            Batas yang perlu Anda ketahui.
          </h1>
          <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-legal-700/55">
            Terakhir diperbarui: 1 Oktober 2026
          </p>
        </div>
      </section>

      <section className="container-legal py-14">
        <div className="prose-legal max-w-3xl">
          <h2 className="font-serif text-2xl text-legal-900">1. Penerimaan ketentuan</h2>
          <p>
            Dengan mengakses situs dan menggunakan fitur {FIRM.legalName}, Anda menyatakan telah
            membaca dan menyetujui ketentuan ini. Bila tidak setuju, mohon tidak menggunakan
            layanan.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">2. Sifat informasi</h2>
          <p>
            Seluruh materi pada situs, termasuk jawaban Advokat AI, bersifat informasi hukum umum.
            Materi tersebut bukan nasihat hukum, pendapat hukum, atau kesimpulan hukum yang mengikat
            atas perkara tertentu. Kami tidak menjamin bahwa informasi tersebut lengkap, mutakhir,
            atau sesuai dengan keadaan Anda.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">3. Tidak ada hubungan advokat–klien</h2>
          <p>
            Penggunaan situs, pengiriman pertanyaan, atau penggunaan fitur Advokat AI tidak
            menciptakan hubungan advokat–klien. Hubungan tersebut hanya terbentuk melalui perjanjian
            tertulis yang disepakati oleh Anda dan {FIRM.legalName}, setelah pemeriksaan konflik
            kepentingan dan kesepakatan biaya.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">4. Batas percakapan AI</h2>
          <p>
            Fitur Advokat AI dibatasi enam pertanyaan per sesi orientasi. Batas ini diterapkan untuk
            menjaga kualitas dan memastikan perkara yang memerlukan penalaran mendalam ditangani
            advokat. Kami dapat mengubah batas tersebut dari waktu ke waktu.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">5. Penggunaan yang dilarang</h2>
          <ul className="mb-5 list-disc space-y-2 pl-5">
            <li>Mengirimkan data pribadi pihak lain tanpa kewenangan.</li>
            <li>Menggunakan fitur untuk menyusun tindakan yang melanggar hukum.</li>
            <li>Mencoba mengakses sistem, data, atau akun tanpa izin.</li>
            <li>Mengirimkan konten yang menyesatkan, ancaman, atau ujaran kebencian.</li>
          </ul>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">6. Kekayaan intelektual</h2>
          <p>
            Teks, tata letak, tandanya, dan materi lain pada situs ini dilindungi hukum. Anda dapat
            mengutip sebagian materi dengan mencantumkan sumber, tetapi tidak diperkenankan
            memperbanyak atau mengomersialkan materi tanpa izin tertulis.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">7. Batas tanggung jawab</h2>
          <p>
            Sejauh diizinkan hukum, {FIRM.legalName} tidak bertanggung jawab atas kerugian yang
            timbul dari keputusan yang diambil semata-mata berdasarkan informasi pada situs atau
            jawaban Advokat AI. Anda bertanggung jawab untuk memperoleh nasihat hukum yang sesuai
            sebelum mengambil tindakan.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">8. Tautan pihak ketiga</h2>
          <p>
            Situs dapat memuat tautan ke portal resmi atau layanan pihak ketiga. Kami tidak
            mengendalikan dan tidak bertanggung jawab atas isi atau praktik privasi pihak ketiga
            tersebut.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">9. Hukum yang berlaku</h2>
          <p>
            Ketentuan ini tunduk pada hukum Republik Indonesia. Sengketa yang timbul akan
            diselesaikan melalui musyawarah, dan bila diperlukan, melalui pengadilan yang berwenang
            di Jakarta Selatan.
          </p>

          <h2 className="mt-10 font-serif text-2xl text-legal-900">10. Perubahan</h2>
          <p>
            Kami dapat memperbarui ketentuan ini. Versi terbaru berlaku sejak ditampilkan pada
            halaman ini.
          </p>

          <div className="mt-10 border-l-2 border-gold-600 bg-sand-100/70 px-5 py-4">
            <p className="text-[12.5px] leading-relaxed text-legal-800/70">
              Pertanyaan mengenai ketentuan ini dapat disampaikan melalui{' '}
              <Link href="/kontak" className="underline decoration-gold-600/50 underline-offset-2">
                halaman kontak
              </Link>{' '}
              atau {FIRM.email}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
