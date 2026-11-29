import Link from 'next/link';
import { FIRM, PRACTICE_AREAS, WHATSAPP_LINK } from '@/lib/constants';

export function SiteFooter() {
  return (
    <footer className="bg-legal-950 text-sand-100/70">
      <div className="container-legal py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center border border-gold-500/40">
                <span className="font-serif text-[19px] font-semibold leading-none text-sand-50">KN</span>
              </span>
              <div>
                <p className="font-serif text-[17px] font-semibold tracking-[0.06em] text-sand-50">
                  KUSUMA NUSANTARA
                </p>
                <p className="mt-1 text-[8.5px] uppercase tracking-[0.32em] text-gold-400">
                  Law Office · Jakarta
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-sand-100/60">
              Kantor hukum yang mendampingi perusahaan dan perseorangan dengan penalaran yang tertib,
              bahasa yang jujur, dan kerahasiaan yang dijaga.
            </p>
            <p className="mt-6 text-[12.5px] leading-relaxed">
              {FIRM.address.line1}
              <br />
              {FIRM.address.line2}, {FIRM.address.city} {FIRM.address.postal}
            </p>
          </div>

          <div>
            <p className="eyebrow !text-gold-400">Bidang Praktik</p>
            <ul className="mt-5 space-y-3 text-[13px]">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link href={`/praktik#${area.slug}`} className="transition-colors hover:text-sand-50">
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow !text-gold-400">Kantor</p>
            <ul className="mt-5 space-y-3 text-[13px]">
              <li><Link href="/profil" className="transition-colors hover:text-sand-50">Profil Kantor</Link></li>
              <li><Link href="/advokat" className="transition-colors hover:text-sand-50">Tim Advokat</Link></li>
              <li><Link href="/konsultasi" className="transition-colors hover:text-sand-50">Advokat AI</Link></li>
              <li><Link href="/wawasan" className="transition-colors hover:text-sand-50">Wawasan Hukum</Link></li>
              <li><Link href="/kontak" className="transition-colors hover:text-sand-50">Kontak & Jadwal</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow !text-gold-400">Hubungi Kami</p>
            <ul className="mt-5 space-y-3 text-[13px]">
              <li>
                <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-sand-50">
                  {FIRM.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${FIRM.email}`} className="transition-colors hover:text-sand-50">
                  {FIRM.email}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-sand-50">
                  WhatsApp (09.00 – 18.00 WIB)
                </a>
              </li>
            </ul>
            <div className="mt-6 border border-white/10 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-400">
                Konsultasi AI
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-sand-100/55">
                Jawaban AI adalah informasi hukum umum. Untuk nasihat yang mengikat, temui advokat kami.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="max-w-4xl text-[11.5px] leading-relaxed text-sand-100/40">
            Kusuma Nusantara Law Office bukan penyedia layanan hukum darurat. Informasi pada situs ini
            bersifat umum dan tidak menciptakan hubungan advokat–klien. Hubungan advokat–klien hanya
            terbentuk melalui perjanjian tertulis. Segala jawaban Advokat AI tidak merupakan nasihat hukum
            yang mengikat.
          </p>
          <div className="mt-5 flex flex-col justify-between gap-3 text-[11.5px] text-sand-100/40 sm:flex-row">
            <p>© {new Date().getFullYear()} Kusuma Nusantara Law Office. Seluruh hak dilindungi.</p>
            <div className="flex gap-5">
              <Link href="/kebijakan-privasi" className="transition-colors hover:text-sand-50">Kebijakan Privasi</Link>
              <Link href="/ketentuan" className="transition-colors hover:text-sand-50">Ketentuan Penggunaan</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
