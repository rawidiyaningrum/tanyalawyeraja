export const FIRM = {
  name: 'Kusuma Nusantara',
  legalName: 'Kusuma Nusantara Law Office',
  shortName: 'KNLO',
  tagline: 'Penasihat hukum yang berdiri di sisi Anda.',
  established: 2011,
  address: {
    line1: 'Menara Kusuma, Lantai 18',
    line2: 'Jl. Letjen Soepomo No. 42, Tebet',
    city: 'Jakarta Selatan',
    region: 'DKI Jakarta',
    postal: '12810',
    country: 'Indonesia',
  },
  phone: '+62 21 5290 8899',
  whatsapp: '6281289001945',
  email: 'kantor@kusumanusantara.id',
  hours: [
    { day: 'Senin – Jumat', time: '09.00 – 18.00 WIB' },
    { day: 'Sabtu', time: '09.00 – 13.00 WIB (dengan perjanjian)' },
    { day: 'Minggu & hari libur nasional', time: 'Tutup' },
  ],
} as const;

export const WHATSAPP_LINK = `https://wa.me/${FIRM.whatsapp}?text=${encodeURIComponent(
  'Selamat pagi, saya ingin menjadwalkan konsultasi dengan advokat Kusuma Nusantara.'
)}`;

export const MAX_FREE_TURNS = 6;

export const AI_DISCLAIMER_SHORT =
  'Jawaban Advokat AI bersifat informasi hukum umum, bukan nasihat hukum yang mengikat.';

export const AI_DISCLAIMER_FULL = [
  'Advokat AI Kusuma Nusantara adalah alat orientasi hukum berbasis dokumen peraturan resmi. Seluruh jawabannya bersifat informasi hukum umum dan tidak merupakan nasihat hukum, pendapat hukum, maupun kesimpulan hukum yang mengikat.',
  'Penggunaan fitur ini tidak menciptakan hubungan advokat–klien, tidak menggantikan pemeriksaan dokumen, dan tidak dapat dijadikan dasar untuk mengambil atau menolak tindakan hukum tertentu.',
  'Untuk memperoleh nasihat hukum yang mengikat, Anda perlu berkonsultasi langsung dengan advokat berizin yang memahami fakta dan dokumen perkara Anda. Percakapan ini dapat diteruskan kepada advokat kami hanya atas persetujuan Anda.',
] as const;

export const PRACTICE_AREAS = [
  {
    slug: 'korporasi-investasi',
    title: 'Korporasi & Investasi',
    summary:
      'Pendirian dan restrukturisasi badan usaha, transaksi modal, uji tuntas, perizinan berusaha, serta pendampingan kepatuhan bagi investor dan direksi.',
    points: ['Pendirian & perubahan anggaran dasar', 'Perjanjian investasi dan pemegang saham', 'Uji tuntas dan akuisisi', 'Tata kelola dan kepatuhan'],
  },
  {
    slug: 'sengketa-litigasi',
    title: 'Sengketa & Litigasi',
    summary:
      'Pendampingan berperkara di pengadilan negeri, pengadilan niaga, arbitrase, dan jalur alternatif penyelesaian sengketa dengan strategi yang terukur.',
    points: ['Gugatan wanprestasi & perbuatan melawan hukum', 'Arbitrase dan mediasi', 'Kepailitan dan penundaan kewajiban', 'Eksekusi putusan'],
  },
  {
    slug: 'ketenagakerjaan',
    title: 'Ketenagakerjaan',
    summary:
      'Penyusunan peraturan perusahaan, perjanjian kerja, penyelesaian perselisihan hubungan industrial, dan pendampingan menghadapi pemeriksaan.',
    points: ['Perjanjian kerja & peraturan perusahaan', 'PHK dan perhitungan pesangon', 'Perselisihan hubungan industrial', 'Audit kepatuhan ketenagakerjaan'],
  },
  {
    slug: 'keluarga-waris',
    title: 'Keluarga & Waris',
    summary:
      'Prenup dan perjanjian perkawinan, perceraian, hak asuh anak, pembagian harta bersama, serta penyelesaian waris secara damai maupun melalui pengadilan.',
    points: ['Perjanjian perkawinan', 'Perceraian & hak asuh anak', 'Harta bersama', 'Waris dan legitimasi'],
  },
  {
    slug: 'properti-pertanahan',
    title: 'Properti & Pertanahan',
    summary:
      'Pemeriksaan sertifikat, transaksi tanah dan bangunan, perjanjian jual beli, sewa menyewa, serta penanganan sengketa kepemilikan.',
    points: ['Uji tuntas sertifikat', 'Jual beli & perikatan pengalihan hak', 'Sewa menyewa komersial', 'Sengketa batas dan kepemilikan'],
  },
  {
    slug: 'data-teknologi',
    title: 'Data & Teknologi',
    summary:
      'Kepatuhan perlindungan data pribadi, kontrak teknologi, penyelesaian sengketa digital, dan pendampingan menghadapi laporan berbasis kanal elektronik.',
    points: ['Kepatuhan UU PDP', 'Kontrak SaaS dan pengolahan data', 'Sengketa konten & reputasi digital', 'Kebijakan privasi dan retensi'],
  },
] as const;

export const TEAM = [
  {
    initials: 'RAK',
    name: 'Raden Aryo Kusuma',
    role: 'Founding Partner',
    focus: 'Sengketa Korporasi & Arbitrase',
    bar: 'PERADI · No. 11.0231',
    bio: 'Lebih dari dua dekade mendampingi perusahaan dan keluarga pemilik usaha dalam sengketa komersial, restrukturisasi, dan arbitrase.',
  },
  {
    initials: 'SNW',
    name: 'Sari Nuswantari',
    role: 'Managing Partner',
    focus: 'Korporasi, Investasi & Kepatuhan',
    bar: 'PERADI · No. 12.0874',
    bio: 'Menangani transaksi modal, uji tuntas, dan kepatuhan lintas sektor dengan perhatian khusus pada tata kelola keluarga usaha.',
  },
  {
    initials: 'BHP',
    name: 'Bagas Haryo Prabowo',
    role: 'Partner',
    focus: 'Ketenagakerjaan & Hubungan Industrial',
    bar: 'PERADI · No. 13.1140',
    bio: 'Mewakili pemberi kerja dan pekerja dalam perselisihan hubungan industrial serta menyusun kebijakan ketenagakerjaan yang dapat diterapkan.',
  },
  {
    initials: 'MLD',
    name: 'Maya Larasati Dewi',
    role: 'Senior Associate',
    focus: 'Keluarga, Waris & Properti',
    bar: 'PERADI · No. 15.2208',
    bio: 'Mendampingi keluarga dalam perencanaan waris, perjanjian perkawinan, dan transaksi properti dengan pendekatan yang tenang dan tertib.',
  },
] as const;

export const VALUES = [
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
] as const;

export const STATS = [
  { value: '14', label: 'Tahun mendampingi klien' },
  { value: '480+', label: 'Perkara dan transaksi' },
  { value: '6', label: 'Bidang praktik utama' },
  { value: '92%', label: 'Klien kembali atau merujuk' },
] as const;

export const INSIGHTS = [
  {
    slug: 'memahami-phk-dan-pesangon',
    category: 'Ketenagakerjaan',
    title: 'Memahami PHK dan perhitungan pesangon setelah UU Cipta Kerja',
    date: '12 September 2026',
    readingTime: '6 menit',
    excerpt:
      'Pemutusan hubungan kerja jarang sesederhana surat pemberitahuan. Ada prosedur, alasan, dan hak yang harus dihitung dengan cermat.',
    body: [
      'Pemutusan hubungan kerja di Indonesia diatur terutama oleh UU No. 13 Tahun 2003 tentang Ketenagakerjaan sebagaimana diubah oleh UU No. 6 Tahun 2023 dan peraturan pelaksananya, antara lain PP No. 35 Tahun 2021. Perubahan tersebut tidak menghapus kewajiban prosedural, tetapi mengubah cara perhitungan sejumlah hak.',
      'Sebelum menilai besaran pesangon, hal pertama yang perlu diperiksa adalah dasar pemutusan. Alasan efisiensi, pelanggaran disiplin, pengunduran diri, dan berakhirnya perjanjian kerja waktu tertentu memiliki konsekuensi yang berbeda. Kesalahan menetapkan dasar pemutusan sering menjadi titik lemah dalam perselisihan.',
      'Kedua, periksa prosedur. Untuk sejumlah alasan, pemberi kerja wajib menempuh perundingan bipartit terlebih dahulu dan menuangkannya dalam risalah. Jika perundingan gagal, perselisihan dapat diteruskan melalui mediasi di dinas ketenagakerjaan sebelum diajukan ke Pengadilan Hubungan Industrial.',
      'Ketiga, hitung hak secara transparan: uang pesangon, uang penghargaan masa kerja, uang penggantian hak, serta hak lain yang belum dipenuhi seperti upah lembur dan cuti yang belum diambil. Perhitungan harus dapat diuji, bukan sekadar angka akhir.',
      'Tulisan ini bersifat informasi umum. Untuk perkara konkret, lakukan pemeriksaan terhadap perjanjian kerja, peraturan perusahaan, surat pemutusan, dan riwayat upah bersama advokat.',
    ],
  },
  {
    slug: 'klausula-baku-dalam-kontrak',
    category: 'Kontrak & Konsumen',
    title: 'Klausula baku yang sering luput diperiksa dalam kontrak konsumen',
    date: '28 Agustus 2026',
    readingTime: '5 menit',
    excerpt:
      'Tidak semua klausula baku dilarang. Yang menjadi persoalan adalah klausula yang memindahkan risiko secara tidak seimbang atau menghapus hak konsumen.',
    body: [
      'UU No. 8 Tahun 1999 tentang Perlindungan Konsumen mengenal klausula baku, yaitu klausula yang telah disiapkan dan ditetapkan secara sepihak oleh pelaku usaha dalam dokumen perjanjian. Pasal 18 mengatur larangan atas sejumlah klausula tertentu.',
      'Contoh yang kerap ditemui adalah klausula yang menyatakan konsumen dianggap telah menyetujui segala perubahan tanpa pemberitahuan, klausula yang membebaskan pelaku usaha dari tanggung jawab atas kerugian akibat kelalaiannya, atau klausula yang mewajibkan konsumen menyerahkan seluruh sengketa kepada pelaku usaha.',
      'Yang perlu dipahami, klausula baku tidak otomatis batal seluruhnya. Penilaian dilakukan terhadap klausula yang dilarang, dan konsumen berhak meminta pengadilan menilai keabsahannya. Karena itu, dokumentasi komunikasi sebelum kontrak ditandatangani menjadi penting.',
      'Dalam praktik, sengketa konsumen dapat ditempuh melalui BPSK atau pengadilan. Pilihan forum, nilai kerugian, dan bukti komunikasi menentukan strategi yang lebih efisien.',
    ],
  },
  {
    slug: 'perlindungan-data-pribadi-2026',
    category: 'Data & Teknologi',
    title: 'Langkah praktis menyiapkan organisasi menghadapi UU PDP',
    date: '3 Juli 2026',
    readingTime: '7 menit',
    excerpt:
      'Kepatuhan data pribadi bukan proyek sekali jadi. Ia menuntut pemetaan data, peran yang jelas, dan kesiapan merespons insiden.',
    body: [
      'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi mengatur hak subjek data, kewajiban pengendali dan prosesor, serta mekanisme penanganan pelanggaran. Masa transisi telah berakhir, sehingga kepatuhan menjadi kebutuhan operasional, bukan persiapan.',
      'Fondasi pertama adalah pemetaan data: data apa yang dikumpulkan, untuk tujuan apa, di mana disimpan, siapa yang mengakses, dan berapa lama disimpan. Tanpa peta ini, kebijakan privasi hanya menjadi dokumen tanpa dasar.',
      'Kedua, tetapkan dasar pemrosesan dan peran. Pengendali dan prosesor memiliki tanggung jawab berbeda. Kontrak dengan vendor teknologi perlu memuat instruksi pemrosesan, kewajiban kerahasiaan, dan mekanisme pemberitahuan insiden.',
      'Ketiga, siapkan prosedur respons insiden dan permintaan subjek data. Tenggat pemberitahuan dan pelaporan menuntut alur yang sudah diuji, bukan disusun saat insiden terjadi.',
      'Terakhir, dokumentasikan. Bukti atas langkah yang diambil akan menentukan posisi organisasi ketika menghadapi pemeriksaan atau sengketa.',
    ],
  },
  {
    slug: 'membeli-tanah-dan-memeriksa-sertifikat',
    category: 'Properti & Pertanahan',
    title: 'Sebelum membeli tanah: apa yang sebenarnya perlu diperiksa',
    date: '19 Mei 2026',
    readingTime: '5 menit',
    excerpt:
      'Sertifikat yang terlihat resmi belum tentu bebas dari masalah. Ada lapisan pemeriksaan yang perlu dilakukan sebelum uang berpindah tangan.',
    body: [
      'Pembelian tanah melibatkan setidaknya tiga lapisan pemeriksaan: kebenaran dokumen, kebenaran subjek, dan kebenaran objek. Ketiganya perlu diperiksa, bukan hanya satu.',
      'Pada lapisan dokumen, periksa keaslian sertifikat dan kesesuaian data pada buku tanah. Pada lapisan subjek, pastikan penjual benar-benar pihak yang berhak dan, bila sudah menikah, perhatikan persetujuan pasangan sesuai ketentuan yang berlaku. Pada lapisan objek, periksa lokasi, batas, status hak, dan ada tidaknya beban seperti hak tanggungan atau sitaan.',
      'UU No. 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria dan PP No. 24 Tahun 1997 tentang Pendaftaran Tanah menjadi rujukan utama dalam memahami pendaftaran dan peralihan hak atas tanah.',
      'Jangan menandatangani perjanjian pengikatan jual beli sebelum memahami konsekuensi pembatalan dan mekanisme pembayaran. Klausula yang tidak jelas tentang wanprestasi kerap menjadi sumber sengketa bertahun-tahun.',
    ],
  },
] as const;

export const PROCESS = [
  {
    step: '01',
    title: 'Sampaikan keadaan Anda',
    body: 'Ceritakan pokok persoalan dengan bahasa sehari-hari. Tidak perlu menyiapkan istilah hukum.',
  },
  {
    step: '02',
    title: 'Advokat AI memetakan isu',
    body: 'Sistem mengenali bidang hukum, fakta kunci, dan dasar peraturan yang relevan sebagai bahan orientasi.',
  },
  {
    step: '03',
    title: 'Dapatkan gambaran awal',
    body: 'Anda menerima ringkasan isu, rujukan peraturan resmi, dan langkah yang lazim dipertimbangkan.',
  },
  {
    step: '04',
    title: 'Lanjutkan dengan advokat',
    body: 'Bila perkara memerlukan penilaian mendalam, percakapan diteruskan kepada advokat berizin kami.',
  },
] as const;

export const FAQS = [
  {
    q: 'Apakah jawaban Advokat AI dapat saya jadikan dasar tindakan hukum?',
    a: 'Tidak. Jawaban Advokat AI adalah informasi hukum umum, bukan nasihat hukum yang mengikat. Setiap tindakan hukum perlu didasarkan pada nasihat advokat yang telah memeriksa fakta dan dokumen perkara Anda.',
  },
  {
    q: 'Mengapa percakapan dibatasi?',
    a: 'Batas percakapan menjaga kualitas analisis dan memastikan perkara yang memerlukan penalaran mendalam ditangani advokat. Setelah batas tercapai, Anda dapat meneruskan ringkasan kepada advokat kami.',
  },
  {
    q: 'Apakah percakapan saya rahasia?',
    a: 'Percakapan disimpan untuk keperluan kelanjutan konsultasi dan tidak dipublikasikan. Bila Anda meneruskan perkara kepada advokat kami, kerahasiaan tunduk pada kode etik advokat.',
  },
  {
    q: 'Apakah saya dikenakan biaya untuk fitur AI?',
    a: 'Fitur Advokat AI dapat digunakan tanpa biaya hingga batas percakapan yang ditentukan. Konsultasi langsung dengan advokat tunduk pada perjanjian biaya yang disepakati sebelum penanganan.',
  },
  {
    q: 'Bidang hukum apa yang dapat dibantu?',
    a: 'Kami memprioritaskan korporasi dan investasi, sengketa dan litigasi, ketenagakerjaan, keluarga dan waris, properti dan pertanahan, serta data dan teknologi. Untuk bidang di luar itu, advokat kami akan mengarahkan bila diperlukan.',
  },
] as const;
