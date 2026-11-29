'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { FIRM } from '@/lib/constants';

const NAV = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/praktik', label: 'Bidang Praktik' },
  { href: '/advokat', label: 'Advokat' },
  { href: '/konsultasi', label: 'Advokat AI' },
  { href: '/wawasan', label: 'Wawasan' },
  { href: '/kontak', label: 'Kontak' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-legal-950 text-sand-100/70 md:block">
        <div className="container-legal flex h-9 items-center justify-between text-[11px] tracking-[0.08em]">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-gold-400" aria-hidden />
              {FIRM.address.city}, {FIRM.address.region}
            </span>
            <span className="h-3 w-px bg-white/15" aria-hidden />
            <span>Senin – Jumat, 09.00 – 18.00 WIB</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Phone className="h-3 w-3 text-gold-400" aria-hidden />
              {FIRM.phone}
            </a>
            <span className="h-3 w-px bg-white/15" aria-hidden />
            <span className="text-gold-300">Informasi hukum, bukan nasihat mengikat</span>
          </div>
        </div>
      </div>

      <div className="border-b border-legal-900/10 bg-sand-50/95 backdrop-blur supports-[backdrop-filter]:bg-sand-50/85">
        <div className="container-legal flex h-[76px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3.5" aria-label={`${FIRM.legalName} — Beranda`}>
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center border border-gold-600/50">
              <span className="font-serif text-[19px] font-semibold leading-none tracking-tight text-legal-900">KN</span>
              <span className="absolute -bottom-px left-1/2 h-px w-5 -translate-x-1/2 bg-gold-600" aria-hidden />
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-[17px] font-semibold leading-none tracking-[0.06em] text-legal-900 sm:text-[19px]">
                KUSUMA NUSANTARA
              </span>
              <span className="mt-1.5 text-[8.5px] font-medium uppercase tracking-[0.32em] text-gold-700 sm:text-[9px]">
                Law Office · Jakarta
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
            {NAV.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-[12.5px] font-medium tracking-[0.02em] transition-colors ${
                    active ? 'text-legal-900' : 'text-legal-800/65 hover:text-legal-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-0.5 left-0 h-px w-full bg-gold-600" aria-hidden />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/kontak" className="btn-primary hidden !px-5 !py-3 xl:inline-flex">
              Jadwalkan Konsultasi
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center border border-legal-900/15 text-legal-900 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-b border-legal-900/10 bg-sand-50 lg:hidden">
          <div className="container-legal flex flex-col py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-legal-900/5 py-3.5 text-[14px] font-medium text-legal-900 last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/kontak" className="btn-primary mt-4 w-full">
              Jadwalkan Konsultasi
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
