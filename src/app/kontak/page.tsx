import { MapPin, Phone, Mail, Clock, ArrowUpRight, MessageCircle } from 'lucide-react';
import { AppointmentForm } from '@/components/appointment-dialog';
import { FIRM, WHATSAPP_LINK } from '@/lib/constants';

export const metadata = {
  title: 'Kontak & Jadwal Konsultasi',
  description:
    'Hubungi Kusuma Nusantara Law Office di Tebet, Jakarta Selatan. Ajukan jadwal konsultasi dengan advokat berizin atau hubungi kami melalui telepon dan WhatsApp.',
};

export default function KontakPage() {
  return (
    <div>
      <section className="border-b border-legal-900/10 bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <p className="eyebrow">Kontak</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
            Mari bicara pada waktu yang tepat.
          </h1>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.9] text-legal-800/75">
            Sampaikan keadaan Anda melalui formulir di bawah, atau hubungi kantor kami pada hari dan
            jam kerja. Kami akan mengonfirmasi jadwal sebelum pertemuan.
          </p>
        </div>
      </section>

      <section className="container-legal py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <div className="border border-legal-900/10 bg-white p-6 shadow-legal">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" aria-hidden />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-legal-700/65">Kantor</p>
                  <p className="mt-2 font-serif text-xl text-legal-900">{FIRM.address.line1}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-legal-800/70">
                    {FIRM.address.line2}
                    <br />
                    {FIRM.address.city} {FIRM.address.postal}, {FIRM.address.region}
                  </p>
                </div>
              </div>
              <div className="mt-4 border-t border-legal-900/10 pt-3 text-[12px] leading-relaxed text-legal-700/60">
                Dekat kawasan Tebet. Parkir tersedia di gedung. Mohon konfirmasi kedatangan agar
                tim kami dapat menyiapkan waktu dan ruang pertemuan.
              </div>
            </div>

            <div className="border border-legal-900/10 bg-white p-6 shadow-legal">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-legal-700/65">Hubungi</p>
              <ul className="mt-3 space-y-3 text-[13.5px]">
                <li>
                  <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2.5 text-legal-900 transition-colors hover:text-gold-800">
                    <Phone className="h-4 w-4 text-gold-700" aria-hidden />
                    {FIRM.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${FIRM.email}`} className="inline-flex items-center gap-2.5 text-legal-900 transition-colors hover:text-gold-800">
                    <Mail className="h-4 w-4 text-gold-700" aria-hidden />
                    {FIRM.email}
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-legal-900 transition-colors hover:text-gold-800">
                    <MessageCircle className="h-4 w-4 text-gold-700" aria-hidden />
                    WhatsApp kantor
                    <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </a>
                </li>
              </ul>
            </div>

            <div className="border border-legal-900/10 bg-white p-6 shadow-legal">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-legal-700/65">
                <Clock className="h-3.5 w-3.5 text-gold-700" aria-hidden />
                Jam layanan
              </p>
              <ul className="mt-3 space-y-2 text-[12.5px] text-legal-800/70">
                {FIRM.hours.map((entry) => (
                  <li key={entry.day} className="flex justify-between gap-4 border-b border-legal-900/5 pb-2 last:border-0 last:pb-0">
                    <span>{entry.day}</span>
                    <span className="text-right text-legal-800/55">{entry.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gold-600/40 bg-sand-100/70 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-800">Catatan</p>
              <p className="mt-2 text-[12px] leading-relaxed text-legal-800/70">
                Untuk perkara mendesak seperti penahanan atau tenggat sidang, hubungi nomor kantor
                dan sampaikan keadaan dengan jelas agar kami dapat menentukan langkah awal.
              </p>
            </div>
          </div>

          <div className="border border-legal-900/10 bg-white p-6 shadow-legal sm:p-8">
            <p className="eyebrow">Formulir jadwal</p>
            <h2 className="mt-3 font-serif text-2xl text-legal-900 sm:text-3xl">
              Ajukan konsultasi dengan advokat
            </h2>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-legal-800/70">
              Isi data berikut. Kami akan menghubungi Anda untuk mengonfirmasi waktu, metode, dan
              hal yang perlu dibawa pada pertemuan pertama.
            </p>
            <div className="mt-7">
              <AppointmentForm source="halaman-kontak" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
