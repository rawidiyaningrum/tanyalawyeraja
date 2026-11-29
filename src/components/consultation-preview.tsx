import { FileText, Lock, MapPin, ShieldCheck } from 'lucide-react';

export function ConsultationPreview() {
  return (
    <div className="relative">
      <div className="absolute -left-3 -top-3 hidden h-full w-full border border-gold-500/30 sm:block" aria-hidden />
      <div className="relative border border-white/15 bg-[#0e1930] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-gold-500/40 font-serif text-[12px] text-gold-300">
              AI
            </span>
            <div>
              <p className="text-[12px] font-semibold tracking-wide text-sand-50">Advokat AI</p>
              <p className="text-[10px] text-sand-100/45">Sesi orientasi hukum</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-sand-100/50">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" aria-hidden />
            6 pertanyaan
          </span>
        </div>

        <div className="space-y-4 px-5 py-6">
          <div className="ml-auto max-w-[85%] bg-legal-700/60 px-4 py-3 text-[12.5px] leading-relaxed text-sand-50/90">
            Saya di-PHK tanpa surat resmi. Apakah pesangon saya tetap harus dibayar?
          </div>

          <div className="max-w-[92%] border-l-2 border-gold-600/70 bg-white/[0.03] px-4 py-3.5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-gold-400">Advokat AI</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-sand-100/80">
              Dasar pemutusan dan prosedurnya perlu dipastikan lebih dahulu. Ketiadaan surat tidak
              otomatis menghapus hak, tetapi membuktikan pemutusan menjadi lebih menantang. Dua hal
              yang biasanya diperiksa:
            </p>
            <ul className="mt-2.5 space-y-1.5 text-[12px] leading-relaxed text-sand-100/65">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-gold-500" aria-hidden />
                Tanggal dan alasan pemutusan yang tercatat.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-gold-500" aria-hidden />
                Perhitungan pesangon, penghargaan masa kerja, dan hak lain.
              </li>
            </ul>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 border border-white/10 px-2 py-1 text-[10px] text-sand-100/55">
                <FileText className="h-3 w-3 text-gold-500" aria-hidden />
                UU 13/2003 · Pasal 151
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/10 px-2 py-1 text-[10px] text-sand-100/55">
                <FileText className="h-3 w-3 text-gold-500" aria-hidden />
                PP 35/2021
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-5 py-4">
          <div className="flex items-center justify-between gap-3 border border-white/10 px-3.5 py-2.5">
            <span className="text-[11.5px] text-sand-100/35">Batas percakapan tercapai</span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-gold-400">Lanjut ke advokat</span>
          </div>
          <div className="mt-3 flex items-start gap-2 text-[9.5px] leading-relaxed text-sand-100/35">
            <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-sand-100/40" aria-hidden />
            Informasi hukum umum, bukan nasihat hukum yang mengikat.
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] uppercase tracking-[0.14em] text-sand-100/40">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3 w-3" aria-hidden /> Terenkripsi
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3 w-3" aria-hidden /> Jakarta Selatan
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3 w-3" aria-hidden /> Advokat berizin
        </span>
      </div>
    </div>
  );
}
