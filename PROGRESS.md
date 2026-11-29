# Kusuma Nusantara Law Office — Catatan Progres

Kantor hukum di Jakarta Selatan. Situs profesional (cleanlook, tegas namun humanis, tidak terkesan "AI") dengan fitur **Advokat AI** sebagai orientasi hukum sebelum konsultasi langsung dengan advokat berizin.

Terakhir diperbarui: 23 Oktober 2026

---

## Tech Stack (final)

- **Next.js 14** (App Router, `output: 'standalone'`) + TypeScript
- **Tailwind CSS 3** dengan palet kustom `legal` / `gold` / `sand`
- **PostgreSQL 16 (Docker)** via driver `pg` murni (tanpa ORM, tanpa migrasi tool) + **fallback in-memory store** bila DB belum siap
- **Font**: Source Serif 4 (heading, via `@fontsource-variable`) + Inter (body)
- **LLM opsional**: OpenAI / Groq / Gemini (JSON output). Bila tidak ada API key, otomatis memakai **basis pengetahuan peraturan internal** — aplikasi tetap berfungsi penuh
- **Deploy**: `deploy.sh` (turnkey) + `Dockerfile` + `docker-compose.yml`

---

## Struktur yang sudah dibuat

```
C:\DEV\Kuntara\
├── deploy.sh                      # skrip deploy turnkey (lihat bawah)
├── Dockerfile                     # multi-stage, node:20-alpine, standalone
├── docker-compose.yml             # service: db (postgres16) + app
├── .env.example                   # template konfigurasi
├── .dockerignore / .gitignore
├── package.json / tsconfig.json / next.config.mjs
├── tailwind.config.js / postcss.config.js
├── scripts/
│   └── init-db.js                 # buat tabel + index
└── src/
    ├── app/
    │   ├── layout.tsx             # header + footer + font + metadata SEO
    │   ├── page.tsx               # beranda
    │   ├── globals.css            # tema, komponen tombol, prose
    │   ├── profil/page.tsx
    │   ├── praktik/page.tsx
    │   ├── advokat/page.tsx
    │   ├── konsultasi/page.tsx    # halaman Advokat AI (chat + disclaimer + FAQ)
    │   ├── wawasan/page.tsx
    │   ├── wawasan/[slug]/page.tsx
    │   ├── kontak/page.tsx
    │   ├── kebijakan-privasi/page.tsx
    │   ├── ketentuan/page.tsx
    │   └── api/
    │       ├── session/route.ts   # GET/POST sesi + cookie httpOnly
    │       ├── chat/route.ts      # inti Advokat AI (limit, rate-limit, reasoning)
    │       └── appointment/route.ts
    ├── components/
    │   ├── site-header.tsx / site-footer.tsx
    │   ├── consultation-preview.tsx / cta-band.tsx
    │   ├── appointment-dialog.tsx # AppointmentForm + AppointmentDialog (modal)
    │   └── chat/chat-interface.tsx
    └── lib/
        ├── constants.ts           # data kantor, bidang praktik, tim, FAQ, disclaimer
        ├── types.ts
        ├── db.ts                  # pool pg + initDatabaseSchema + memoryStore
        ├── legal-knowledge.ts     # basis pengetahuan peraturan (9 bidang)
        ├── ai-engine.ts           # deteksi bidang, analisis intake, LLM + fallback
        └── session-store.ts       # persistensi konsultasi & jadwal
```

---

## Fitur AI yang sudah jalan

1. **Deteksi bidang hukum** dari teks user (keyword scoring) → Ketenagakerjaan, Kontrak, Korporasi, Keluarga/Waris, Properti, Data/Teknologi, Konsumen, Pidana, Kepailitan, Umum.
2. **Analisis intake**: menangkap fakta kunci (tanggal, nominal, dokumen), menilai urgensi (rendah/sedang/tinggi).
3. **Penalaran dengan rujukan resmi**: setiap jawaban menyertakan `LegalReference` (nama peraturan, pasal, catatan, sumber JDIH/BPK).
4. **LLM opsional**: sistem prompt ketat (tidak mengarang pasal, wajib menegaskan disclaimer, no emoji, maks ±280 kata). Provider dicoba berurutan: OpenAI → Groq → Gemini → fallback.
5. **Limitasi percakapan**: 6 putaran user/sesi. Setelah tercapai → `limitReached`, muncul **Ringkasan Perkara** yang bisa diteruskan ke advokat.
6. **Eskalasi ke advokat**: tombol "Ajukan Jadwal Advokat" (modal form) + WhatsApp. Ringkasan sesi otomatis terisi sebagai uraian perkara.
7. **Disclaimer**: tampil di menu/sidebar chat, di setiap balasan, halaman penuh di `/konsultasi#disclaimer`, footer, dan halaman Ketentuan.
8. **Rate-limit** sederhana per IP (40 req / 10 menit).

---

## Basis data

Tabel (dibuat otomatis oleh `scripts/init-db.js` dan oleh app saat runtime):

- `consultations` — id, session_id (unique), client_name, client_phone, client_email, topic, summary, messages_count, status, **intake (JSONB)**, created_at, updated_at
- `chat_messages` — id, session_id, role, content, legal_references (TEXT/JSON), created_at
- `advocate_appointments` — id, full_name, phone_number, email, legal_area, case_description, preferred_date, preferred_method, session_id, status, created_at

Jika DB tidak tersedia, aplikasi **tetap jalan** memakai `memoryStore` (tidak crash). Saat DB hidup lagi, otomatis memakai DB.

---

## Hasil verifikasi (SUDAH DILAKUKAN)

`npm run build` → **sukses**, 16 halaman, tanpa error TypeScript/lint.

Smoke test runtime (server standalone di port 3111):

```
SESSION: <uuid>  max: 6  status: 200
AREA: Ketenagakerjaan | URGENCY: sedang | REFS: 4 | TURNS: 1
LIMIT REACHED at turn: 6 | limitReached: true
APPOINTMENT: 200 true | ref: queued
```

Catatan: `ref: queued` muncul karena saat test **DB belum berjalan** (fallback memory store). Saat Postgres hidup, akan mengembalikan `id` numerik dari tabel.

---

## Perintah `deploy.sh`

```
./deploy.sh              # deploy/update penuh (git pull + build + up)
./deploy.sh update       # sama dengan di atas
./deploy.sh restart      # restart app tanpa build
./deploy.sh logs         # tail log app
./deploy.sh status       # status kontainer
./deploy.sh backup       # pg_dump ke ./backups
./deploy.sh restore <f>  # restore dari berkas .sql
./deploy.sh down         # hentikan layanan (data tetap)
./deploy.sh reset        # HAPUS kontainer + volume (permanen)
./deploy.sh help
```

Yang dilakukan `deploy.sh` saat deploy:
1. Cek & (bila perlu) pasang Docker (apt).
2. Deteksi `docker compose` v2 atau `docker-compose`.
3. Buat `.env` dari `.env.example` bila belum ada + **password Postgres acak**.
4. `git fetch` + `git pull --ff-only` (auto-update dari repo).
5. `docker compose build --pull app`.
6. `up -d db` → tunggu `pg_isready` → `up -d app`.
7. Jalankan `node scripts/init-db.js` untuk memastikan skema.
8. `docker image prune -f`, tampilkan URL akses.

Skrip sudah lolos `bash -n` (syntax check) via WSL.

---

## Yang BELUM / TODO berikutnya

- [ ] Inisialisasi **git repo** + remote (untuk auto `git pull` di deploy.sh). Saat ini folder bukan repo git.
- [ ] Uji **end-to-end dengan Postgres hidup** (docker compose up) untuk verifikasi penyimpanan ke tabel (bukan memory fallback).
- [ ] Isi kredensial LLM di `.env` bila ingin jawaban yang lebih kaya (opsional).
- [ ] Pertimbangkan **Nginx + HTTPS (Let's Encrypt)** reverse proxy untuk produksi (belum dibuat).
- [ ] Opsional: ganti nomor WhatsApp / telepon / alamat di `src/lib/constants.ts` dan `.env.example` (saat ini placeholder: 6281289001945, +62 21 5290 8899, Tebet).
- [ ] Opsional: tambah gambar/foto kantor & tim di `public/` (saat ini desain murni tipografi, tanpa foto).
- [ ] Pertimbangkan endpoint admin untuk melihat `advocate_appointments` (belum ada).

---

## Cara menjalankan lokal cepat

```bash
# tanpa database (pakai fallback memory)
npm install
npm run dev            # http://localhost:3000

# dengan database docker
cp .env.example .env
docker compose up -d db
npm run db:init        # atau: docker compose run --rm app node scripts/init-db.js
npm run dev
```
