import type { LegalReference } from './types';

const JDIH = 'https://jdih.go.id';
const PERATURAN = 'https://peraturan.go.id';

export interface KnowledgeEntry {
  id: string;
  area: string;
  label: string;
  keywords: string[];
  opening: string;
  considerations: string[];
  steps: string[];
  questions: string[];
  references: LegalReference[];
}

export const LEGAL_KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: 'ketenagakerjaan',
    area: 'Ketenagakerjaan',
    label: 'PHK, pesangon, kontrak kerja, perselisihan industrial',
    keywords: [
      'phk', 'pesangon', 'karyawan', 'pekerja', 'buruh', 'upah', 'gaji', 'kontrak kerja',
      'pkwt', 'pkwtt', 'resign', 'mengundurkan diri', 'dipecat', 'peraturan perusahaan',
      'hubungan industrial', 'lembur', 'thr', 'bpjs', 'cuti', 'serikat pekerja',
    ],
    opening:
      'Persoalan ketenagakerjaan biasanya bertumpu pada tiga hal: dasar pemutusan atau perselisihan, prosedur yang ditempuh, dan perhitungan hak yang timbul. Ketiganya perlu dipisahkan agar gambaran awal tidak keliru.',
    considerations: [
      'Status hubungan kerja menentukan rezim hukum yang berlaku. Perjanjian kerja waktu tertentu (PKWT) dan waktu tidak tertentu (PKWTT) memiliki konsekuensi berbeda terhadap pengakhiran hubungan kerja.',
      'Alasan pemutusan hubungan kerja harus dapat dibuktikan. Pemutusan karena pelanggaran disiplin menuntut adanya peraturan perusahaan atau perjanjian kerja yang jelas, serta prosedur pemeriksaan yang diikuti.',
      'Perhitungan hak tidak berhenti pada pesangon. Uang penghargaan masa kerja, uang penggantian hak, upah yang belum dibayar, lembur, dan cuti yang belum diambil perlu diperiksa satu per satu.',
      'Perselisihan hubungan industrial wajib menempuh perundingan bipartit terlebih dahulu. Bila gagal, perselisihan dapat diteruskan melalui mediasi atau konsiliasi sebelum ke Pengadilan Hubungan Industrial.',
    ],
    steps: [
      'Kumpulkan perjanjian kerja, peraturan perusahaan, surat pemutusan, slip upah, dan bukti komunikasi.',
      'Pastikan tanggal dan alasan pemutusan tertulis secara jelas, termasuk pihak yang menandatangani.',
      'Hitung hak secara terperinci dan bandingkan dengan perhitungan pemberi kerja.',
      'Catat tenggat pengajuan gugatan ke Pengadilan Hubungan Industrial agar tidak kehilangan hak.',
    ],
    questions: [
      'Apakah hubungan kerja Anda diikat perjanjian kerja waktu tertentu atau waktu tidak tertentu?',
      'Apa alasan pemutusan yang tertulis dalam surat, dan tanggal berapa surat itu diterima?',
      'Apakah sudah ada perundingan bipartit dan risalahnya?',
    ],
    references: [
      {
        title: 'UU No. 13 Tahun 2003 tentang Ketenagakerjaan',
        article: 'Pasal 151, 155, 156',
        note: 'Mengatur prosedur dan dasar pemutusan hubungan kerja serta komponen pesangon.',
        source: 'Jaringan Dokumentasi dan Informasi Hukum Nasional',
        url: JDIH,
      },
      {
        title: 'UU No. 6 Tahun 2023 tentang Penetapan Perppu Cipta Kerja',
        article: 'Ketentuan ketenagakerjaan',
        note: 'Mengubah sejumlah ketentuan UU Ketenagakerjaan, termasuk perhitungan pesangon.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'PP No. 35 Tahun 2021',
        article: 'Pasal 40 – 43',
        note: 'Peraturan pelaksana mengenai perjanjian kerja waktu tertentu, alih daya, dan waktu kerja.',
        source: 'JDIH Kementerian Ketenagakerjaan',
        url: JDIH,
      },
      {
        title: 'UU No. 2 Tahun 2004 tentang Penyelesaian Perselisihan Hubungan Industrial',
        article: 'Pasal 1 – 4, 55 – 57',
        note: 'Mengatur tahapan bipartit, mediasi, konsiliasi, dan kewenangan Pengadilan Hubungan Industrial.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
  {
    id: 'kontrak',
    area: 'Kontrak & Perjanjian',
    label: 'Wanprestasi, perjanjian, ganti rugi, klausula',
    keywords: [
      'kontrak', 'perjanjian', 'wanprestasi', 'ingkar janji', 'ganti rugi', 'klausula',
      'mou', 'pks', 'utang', 'piutang', 'denda', 'penalti', 'pembatalan', 'force majeure',
      'keadaan memaksa', 'jaminan', 'penjamin', 'notaris', 'materai',
    ],
    opening:
      'Sengketa kontrak umumnya berputar pada tiga pertanyaan: apakah perjanjian sah dan mengikat, apakah ada pihak yang tidak memenuhi prestasi, dan kerugian apa yang dapat dibuktikan. Jawaban atas ketiganya menentukan arah penyelesaian.',
    considerations: [
      'Keabsahan perjanjian dinilai dari syarat subjektif dan objektif. Kecakapan dan kesepakatan memengaruhi dapat tidaknya perjanjian dibatalkan, sedangkan sebab yang halal dan objek tertentu memengaruhi keabsahannya.',
      'Wanprestasi tidak selalu berarti perjanjian otomatis batal. Biasanya diperlukan somasi, tenggat yang wajar, dan pernyataan lalai sebelum menuntut pembatalan atau ganti rugi.',
      'Klausula denda, pembatasan tanggung jawab, dan forum penyelesaian sengketa perlu dibaca dalam satu kesatuan. Klausula yang saling bertentangan menyulitkan penegakan hak.',
      'Kerugian harus dapat dibuktikan dan memiliki hubungan sebab akibat dengan wanprestasi. Kerugian yang terlalu jauh dari perbuatan sering tidak dikabulkan.',
    ],
    steps: [
      'Kumpulkan perjanjian beserta seluruh adendum, lampiran, dan komunikasi perubahan.',
      'Susun kronologi tanggal pembayaran, penyerahan, dan tagihan yang belum dipenuhi.',
      'Kirim somasi yang menetapkan tenggat dan akibat hukum bila tidak dipenuhi.',
      'Pertimbangkan mediasi atau arbitrase bila perjanjian memuat klausula penyelesaian sengketa.',
    ],
    questions: [
      'Apa bentuk perjanjiannya, dan apakah ada perubahan yang disepakati secara tertulis?',
      'Prestasi mana yang tidak dipenuhi, dan sejak tanggal berapa?',
      'Apakah perjanjian memuat klausula denda, pembatalan, atau forum sengketa tertentu?',
    ],
    references: [
      {
        title: 'Kitab Undang-Undang Hukum Perdata',
        article: 'Pasal 1320, 1338, 1243, 1249, 1365',
        note: 'Syarat sah perjanjian, kekuatan mengikat, wanprestasi, dan perbuatan melawan hukum.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 30 Tahun 1999 tentang Arbitrase dan Alternatif Penyelesaian Sengketa',
        article: 'Pasal 1 – 4, 60',
        note: 'Ruang lingkup arbitrase dan batas pengajuan pembatalan putusan arbitrase.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'Kitab Undang-Undang Hukum Perdata',
        article: 'Pasal 1266, 1267',
        note: 'Syarat pembatalan perjanjian timbal balik dan akibat pembatalan.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
  {
    id: 'korporasi',
    area: 'Korporasi & Investasi',
    label: 'PT, saham, direksi, RUPS, akuisisi, perizinan',
    keywords: [
      'pt', 'perseroan', 'saham', 'direktur', 'komisaris', 'rups', 'akta', 'anggaran dasar',
      'modal', 'investor', 'investasi', 'akuisisi', 'due diligence', 'uji tuntas', 'holding',
      'cv', 'firma', 'yayasan', 'pengurus', 'pemegang saham', 'dividen', 'perizinan',
    ],
    opening:
      'Persoalan korporasi perlu dibaca dari tiga lapis: dokumen konstituif perusahaan, keputusan organ perusahaan, dan perjanjian dengan pihak ketiga. Ketidaksesuaian antar lapis itu merupakan sumber sengketa yang paling sering muncul.',
    considerations: [
      'Anggaran dasar dan akta perubahan menentukan kewenangan organ perseroan. Tindakan direksi yang melampaui kewenangan dapat menimbulkan persoalan keabsahan terhadap pihak ketiga.',
      'Keputusan RUPS harus memenuhi kuorum dan tata cara yang ditentukan anggaran dasar serta undang-undang. Cacat prosedur dapat menjadi dasar pengujian keputusan.',
      'Perjanjian pemegang saham sering memuat hak khusus, pembatasan pengalihan saham, dan mekanisme penyelesaian deadlock. Klausula ini perlu selaras dengan anggaran dasar.',
      'Dalam transaksi investasi atau akuisisi, uji tuntas atas perizinan, utang, sengketa, dan kepatuhan ketenagakerjaan sama pentingnya dengan uji tuntas finansial.',
    ],
    steps: [
      'Kumpulkan akta pendirian, seluruh akta perubahan, dan susunan pemegang saham terakhir.',
      'Periksa keputusan RUPS dan kewenangan penandatangan dokumen perusahaan.',
      'Petakan perjanjian material yang mengikat perseroan, termasuk jaminan dan utang.',
      'Untuk transaksi, susun daftar uji tuntas dan daftar kondisi sebelum penandatanganan.',
    ],
    questions: [
      'Apakah persoalan menyangkut hubungan antar pemegang saham, kewenangan direksi, atau transaksi dengan pihak ketiga?',
      'Apakah ada perjanjian pemegang saham di luar anggaran dasar?',
      'Apakah keputusan yang dipersoalkan telah dituangkan dalam akta notaris?',
    ],
    references: [
      {
        title: 'UU No. 40 Tahun 2007 tentang Perseroan Terbatas',
        article: 'Pasal 1, 7, 61, 84, 104 – 105',
        note: 'Dasar pendirian, kewenangan organ, hak pemegang saham, dan tata cara RUPS.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 6 Tahun 2023 tentang Penetapan Perppu Cipta Kerja',
        article: 'Ketentuan perseroan dan perizinan berusaha',
        note: 'Perubahan ketentuan perseroan, modal, dan perizinan berusaha.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 25 Tahun 2007 tentang Penanaman Modal',
        article: 'Pasal 1 – 5',
        note: 'Prinsip penanaman modal, bentuk badan usaha, dan perlakuan terhadap penanam modal.',
        source: 'JDIH BKPM',
        url: JDIH,
      },
      {
        title: 'Kitab Undang-Undang Hukum Perdata',
        article: 'Pasal 1320, 1338',
        note: 'Keabsahan dan kekuatan mengikat perjanjian, termasuk perjanjian pemegang saham.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
  {
    id: 'keluarga',
    area: 'Keluarga & Waris',
    label: 'Perceraian, hak asuh, harta bersama, waris',
    keywords: [
      'cerai', 'perceraian', 'perkawinan', 'nikah', 'hak asuh', 'anak', 'harta bersama',
      'gono gini', 'waris', 'warisan', 'ahli waris', 'hibah', 'wasiat', 'prenup',
      'perjanjian perkawinan', 'kawin siri', 'nafkah', 'talak', 'itsbat',
    ],
    opening:
      'Perkara keluarga menyentuh hal yang paling pribadi, sehingga ketenangan dan ketertiban dokumen menjadi penting. Secara hukum, fokusnya biasanya pada status perkawinan, harta yang diperoleh selama perkawinan, dan kedudukan anak.',
    considerations: [
      'Harta bersama mencakup harta yang diperoleh selama perkawinan, kecuali yang diperoleh melalui warisan atau hibah kepada salah satu pihak. Pemisahan dan pembuktian asal harta menjadi kunci.',
      'Perjanjian perkawinan dapat mengubah pengaturan harta, tetapi harus dibuat dan dicatat sesuai ketentuan. Perjanjian yang dibuat setelah perkawinan memiliki syarat tersendiri.',
      'Hak asuh anak diputuskan berdasarkan kepentingan terbaik anak. Pola asuh, kedekatan, dan kemampuan orang tua dinilai, bukan semata keinginan salah satu pihak.',
      'Waris dibagi berdasarkan ketentuan hukum yang berlaku bagi pewaris. Ahli waris, bagian, dan adanya wasiat atau hibah perlu diperiksa sebelum menghitung bagian.',
    ],
    steps: [
      'Kumpulkan akta perkawinan, kartu keluarga, akta kelahiran anak, dan dokumen kepemilikan harta.',
      'Petakan harta berdasarkan waktu perolehan dan sumbernya.',
      'Untuk waris, susun silsilah ahli waris dan periksa adanya wasiat atau hibah.',
      'Pertimbangkan mediasi keluarga sebelum menempuh jalur pengadilan.',
    ],
    questions: [
      'Apakah perkawinan dicatat secara resmi dan di mana akta perkawinannya diterbitkan?',
      'Harta yang dipersoalkan diperoleh sebelum atau selama perkawinan, dan atas nama siapa?',
      'Apakah ada anak di bawah umur yang memerlukan pengaturan hak asuh dan nafkah?',
    ],
    references: [
      {
        title: 'UU No. 1 Tahun 1974 tentang Perkawinan',
        article: 'Pasal 31, 35, 37, 41',
        note: 'Kedudukan suami istri, harta bersama, dan akibat perceraian terhadap anak.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 16 Tahun 2019 tentang Perubahan UU Perkawinan',
        article: 'Pasal 7',
        note: 'Batas usia perkawinan dan syarat perkawinan.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'Kitab Undang-Undang Hukum Perdata',
        article: 'Pasal 830, 852, 913 – 916',
        note: 'Pewarisan, golongan ahli waris, dan legitieme portie.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'Instruksi Presiden No. 1 Tahun 1991 tentang Kompilasi Hukum Islam',
        article: 'Pasal 77 – 86, 96 – 97',
        note: 'Harta perkawinan dan pembagian waris bagi mereka yang tunduk pada hukum Islam.',
        source: 'JDIH Mahkamah Agung',
        url: JDIH,
      },
    ],
  },
  {
    id: 'properti',
    area: 'Properti & Pertanahan',
    label: 'Sertifikat, jual beli tanah, sewa, sengketa batas',
    keywords: [
      'tanah', 'sertifikat', 'properti', 'rumah', 'jual beli', 'ppjb', 'ajb', 'shm',
      'hgb', 'hak pakai', 'girik', 'letter c', 'sengketa tanah', 'batas', 'sewa',
      'kontrakan', 'kos', 'developer', 'pengembang', 'ukur', 'bpn', 'agraria',
    ],
    opening:
      'Persoalan pertanahan dan properti hampir selalu berlapis: dokumen, subjek yang berhak, dan objek tanahnya. Pemeriksaan yang baik memisahkan ketiga lapisan itu sebelum menyimpulkan status kepemilikan.',
    considerations: [
      'Sertifikat merupakan tanda bukti hak yang kuat, tetapi bukan satu-satunya faktor. Buku tanah, riwayat peralihan, dan kesesuaian data fisik perlu diperiksa.',
      'Peralihan hak atas tanah harus dilakukan sesuai ketentuan dan oleh pejabat yang berwenang. Perjanjian pengikatan jual beli belum memindahkan hak, tetapi menimbulkan kewajiban yang dapat dituntut.',
      'Beban seperti hak tanggungan, sitaan, atau blokir dapat memengaruhi kemampuan pemilik mengalihkan hak. Pemeriksaan beban sama pentingnya dengan pemeriksaan keaslian dokumen.',
      'Sewa menyewa komersial perlu mengatur jangka waktu, perpanjangan, pemeliharaan, dan akibat pengakhiran dini secara tegas untuk menghindari sengketa.',
    ],
    steps: [
      'Periksa salinan sertifikat dan lakukan pengecekan ke kantor pertanahan setempat.',
      'Pastikan identitas penjual, status perkawinan, dan kewenangannya mengalihkan hak.',
      'Periksa beban, sitaan, dan kesesuaian luas serta batas tanah di lapangan.',
      'Gunakan rekening penampung atau mekanisme pembayaran bertahap yang terikat pada penyerahan dokumen.',
    ],
    questions: [
      'Apa jenis hak atas tanah yang tercatat, dan atas nama siapa?',
      'Apakah ada perjanjian pengikatan jual beli atau pembayaran yang sudah dilakukan?',
      'Apakah Anda sudah melakukan pengecekan ke kantor pertanahan atas beban dan sitaan?',
    ],
    references: [
      {
        title: 'UU No. 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria',
        article: 'Pasal 19 – 26',
        note: 'Pendaftaran tanah, jenis hak atas tanah, dan peralihan hak milik.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'PP No. 24 Tahun 1997 tentang Pendaftaran Tanah',
        article: 'Pasal 37 – 39',
        note: 'Syarat dan tata cara peralihan hak atas tanah.',
        source: 'JDIH Kementerian ATR/BPN',
        url: JDIH,
      },
      {
        title: 'UU No. 4 Tahun 1996 tentang Hak Tanggungan',
        article: 'Pasal 1, 6, 11, 14',
        note: 'Pembebanan hak tanggungan dan eksekusinya.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'Kitab Undang-Undang Hukum Perdata',
        article: 'Pasal 1457, 1470, 1548',
        note: 'Kewajiban penjual, jaminan terhadap cacat, dan sewa menyewa.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
  {
    id: 'data-teknologi',
    area: 'Data & Teknologi',
    label: 'UU PDP, UU ITE, privasi, konten digital, siber',
    keywords: [
      'data pribadi', 'pdp', 'privasi', 'ite', 'internet', 'medsos', 'media sosial',
      'pencemaran nama baik', 'fitnah', 'hinaan', 'akun', 'hack', 'peretasan', 'phishing',
      'kebocoran data', 'digital', 'aplikasi', 'startup', 'saas', 'konten', 'email',
      'penipuan online', 'online', 'teknologi',
    ],
    opening:
      'Persoalan data dan teknologi bersinggungan antara hukum perlindungan data, ketentuan transaksi elektronik, dan hukum pidana. Penting untuk memisahkan pelanggaran administratif, perdata, dan pidana karena jalur penyelesaiannya berbeda.',
    considerations: [
      'UU Perlindungan Data Pribadi membedakan pengendali dan prosesor data, dengan kewajiban serta tanggung jawab yang berbeda. Peran ini perlu dipastikan sebelum menilai pelanggaran.',
      'Subjek data memiliki hak atas informasi, akses, perbaikan, penghapusan, dan penarikan persetujuan. Permintaan subjek data harus ditangani dalam tenggat yang ditentukan.',
      'UU ITE mengatur perbuatan yang dilarang terkait informasi elektronik dan transaksi elektronik, termasuk pencemaran nama baik dan akses ilegal. Unsur-unsur pasal harus dipenuhi secara kumulatif.',
      'Kebocoran data menuntut respons terkoordinasi: containment, pencatatan, pemberitahuan kepada pihak berwenang dan subjek data bila disyaratkan, serta perbaikan sistem.',
    ],
    steps: [
      'Dokumentasikan peristiwa, waktu, dan bukti elektronik beserta tautan atau tangkapan layar.',
      'Identifikasi peran Anda sebagai subjek data, pengguna, pengendali, atau prosesor.',
      'Untuk konten yang dipersoalkan, simpan bukti sebelum melakukan permintaan penurunan konten.',
      'Untuk insiden kebocoran, aktifkan prosedur respons dan catat setiap tindakan yang diambil.',
    ],
    questions: [
      'Apakah persoalan menyangkut data pribadi Anda, konten yang dipublikasikan, atau transaksi elektronik?',
      'Apakah Anda telah menghubungi penyelenggara sistem elektronik terkait?',
      'Bukti elektronik apa yang sudah tersimpan, dan apakah dapat diverifikasi keasliannya?',
    ],
    references: [
      {
        title: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi',
        article: 'Pasal 20 – 21, 35, 46 – 47',
        note: 'Hak subjek data, kewajiban pengendali, dan sanksi administratif.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 19 Tahun 2016 tentang Perubahan UU ITE',
        article: 'Pasal 26, 27, 30, 32',
        note: 'Hak atas informasi elektronik, perbuatan yang dilarang, dan akses ilegal.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE',
        article: 'Ketentuan pencemaran nama baik dan transaksi elektronik',
        note: 'Perubahan rumusan beberapa pasal UU ITE, termasuk Pasal 27A.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'PP No. 71 Tahun 2019 tentang Penyelenggaraan Sistem dan Transaksi Elektronik',
        article: 'Pasal 14 – 22',
        note: 'Kewajiban penyelenggara sistem elektronik dan pengelolaan data.',
        source: 'JDIH Kementerian Kominfo',
        url: JDIH,
      },
    ],
  },
  {
    id: 'konsumen',
    area: 'Perlindungan Konsumen',
    label: 'Klausula baku, produk cacat, refund, sengketa konsumen',
    keywords: [
      'konsumen', 'beli', 'pembelian', 'refund', 'pengembalian dana', 'barang', 'produk',
      'cacat', 'garansi', 'klausula baku', 'toko', 'marketplace', 'ecommerce', 'e-commerce',
      'penipuan jual beli', 'bpk', 'bpsk', 'pelaku usaha',
    ],
    opening:
      'Sengketa konsumen umumnya dinilai dari tiga hal: informasi yang diberikan pelaku usaha, kewajiban yang tidak dipenuhi, dan kerugian yang dialami konsumen. Dokumen pembelian dan komunikasi menjadi bukti utama.',
    considerations: [
      'Konsumen berhak memperoleh informasi yang benar dan jelas mengenai barang atau jasa. Informasi yang menyesatkan dapat menjadi dasar tuntutan.',
      'Klausula baku yang mengalihkan risiko secara tidak seimbang atau menghapus hak konsumen dapat dinyatakan tidak sah.',
      'Pelaku usaha bertanggung jawab atas kerugian konsumen akibat barang atau jasa yang diperdagangkan, dengan pembatasan tertentu yang diatur undang-undang.',
      'Sengketa dapat diselesaikan melalui pengadilan, BPSK, atau mekanisme penyelesaian sengketa yang disediakan penyelenggara marketplace.',
    ],
    steps: [
      'Simpan bukti pembelian, iklan, deskripsi produk, dan seluruh komunikasi dengan penjual.',
      'Ajukan keberatan tertulis dan beri tenggat yang wajar sebelum menempuh jalur sengketa.',
      'Periksa syarat dan ketentuan untuk memahami forum penyelesaian yang disepakati.',
      'Untuk nilai kecil, pertimbangkan BPSK agar biaya dan waktu lebih efisien.',
    ],
    questions: [
      'Apa yang dijanjikan penjual dibandingkan dengan yang Anda terima?',
      'Apakah Anda telah mengajukan keberatan tertulis dan bagaimana responsnya?',
      'Apakah transaksi dilakukan melalui marketplace yang memiliki mekanisme sengketa?',
    ],
    references: [
      {
        title: 'UU No. 8 Tahun 1999 tentang Perlindungan Konsumen',
        article: 'Pasal 4, 7, 18, 19',
        note: 'Hak dan kewajiban konsumen serta pelaku usaha, klausula baku, dan tanggung jawab ganti rugi.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'Kitab Undang-Undang Hukum Perdata',
        article: 'Pasal 1457, 1470',
        note: 'Kewajiban penjual dan jaminan atas cacat tersembunyi.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
  {
    id: 'pidana',
    area: 'Pidana & Pelaporan',
    label: 'Laporan polisi, praperadilan, penipuan, pendampingan',
    keywords: [
      'pidana', 'laporan polisi', 'polisi', 'penipuan', 'penggelapan', 'pemalsuan',
      'pencurian', 'praperadilan', 'tersangka', 'terlapor', 'saksi', 'korban', 'pemanggilan',
      'kuasa hukum', 'penahanan', 'penyidikan', 'penuntutan', 'pengadilan negeri', 'kuhap',
    ],
    opening:
      'Perkara pidana bergerak dalam tahapan yang tegas: penyelidikan, penyidikan, penuntutan, dan pemeriksaan di pengadilan. Hak Anda berbeda pada setiap tahap, sehingga posisi perkara perlu dipastikan lebih dahulu.',
    considerations: [
      'Setiap orang yang diperiksa berhak didampingi penasihat hukum. Pendampingan sejak penyidikan membantu menjaga keterangan tetap konsisten dan hak prosedural tidak dilanggar.',
      'Laporan polisi tidak otomatis berarti perkara dilanjutkan. Penyidik menilai unsur delik dan bukti awal, sehingga dokumen pendukung memegang peranan penting.',
      'Upaya praperadilan menyangkut keabsahan penangkapan, penahanan, penghentian penyidikan, atau penetapan tersangka, bukan penilaian atas kesalahan materiil.',
      'Untuk perkara ekonomi, batas antara wanprestasi dan tindak pidana sering kabur. Pemilihan jalur yang tepat menghindari kriminalisasi atas sengketa perdata.',
    ],
    steps: [
      'Catat tahapan perkara, nomor laporan, dan identitas penyidik yang menangani.',
      'Kumpulkan bukti dokumen, saksi, dan komunikasi secara kronologis.',
      'Hadir dengan pendampingan penasihat hukum pada setiap pemeriksaan.',
      'Simpan salinan setiap surat panggilan, berita acara, dan keputusan.',
    ],
    questions: [
      'Pada tahap apa perkara Anda sekarang: laporan, penyidikan, penuntutan, atau persidangan?',
      'Apakah Anda berposisi sebagai pelapor, saksi, atau pihak yang dilaporkan?',
      'Apakah sudah ada pemanggilan tertulis dan apakah Anda telah memberikan keterangan?',
    ],
    references: [
      {
        title: 'Kitab Undang-Undang Hukum Acara Pidana',
        article: 'Pasal 1, 50 – 54, 77, 109, 140',
        note: 'Hak tersangka dan terdakwa, praperadilan, serta tahapan penyidikan dan penuntutan.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana',
        article: 'Buku Kesatu dan Buku Kedua',
        note: 'Kodifikasi hukum pidana nasional yang berlaku sejak 2 Januari 2026, termasuk ketentuan peralihan.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 18 Tahun 2003 tentang Advokat',
        article: 'Pasal 1, 18, 22',
        note: 'Peran advokat, kerahasiaan hubungan dengan klien, dan kewajiban membela kepentingan klien.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
  {
    id: 'pailit',
    area: 'Kepailitan & Utang',
    label: 'Pailit, PKPU, penagihan utang, jaminan',
    keywords: [
      'pailit', 'pkpu', 'utang', 'piutang', 'kreditur', 'debitor', 'tagihan', 'penagihan',
      'gugatan sederhana', 'somasi', 'lelang', 'jaminan', 'fidusia', 'bank', 'pinjaman',
      'kredit macet', 'insolvensi',
    ],
    opening:
      'Persoalan utang piutang bertumpu pada pembuktian hubungan utang dan posisi para pihak. Perlu dipastikan apakah persoalan menyangkut penagihan individual, jaminan, atau upaya kepailitan yang melibatkan banyak kreditor.',
    considerations: [
      'Kepailitan memiliki syarat ketat, termasuk adanya utang yang jatuh waktu dan dapat dibayar serta syarat kreditor. Utang yang diperdebatkan belum tentu memenuhi syarat tersebut.',
      'PKPU memberi ruang restrukturisasi sebelum pailit. Bagi debitor, mekanisme ini dapat menjadi jalan untuk mengajukan rencana perdamaian.',
      'Jaminan kebendaan seperti hak tanggungan dan fidusia memberi kreditor posisi tertentu, tetapi eksekusinya tunduk pada prosedur yang berlaku.',
      'Untuk piutang sederhana, gugatan sederhana di pengadilan negeri dapat menjadi pilihan yang lebih cepat dan murah.',
    ],
    steps: [
      'Kumpulkan perjanjian utang, bukti transfer, pengakuan utang, dan jaminan.',
      'Hitung pokok, bunga, dan denda berdasarkan perjanjian dan batas yang berlaku.',
      'Kirim somasi yang jelas beserta tenggat dan rincian tagihan.',
      'Pertimbangkan gugatan sederhana, PKPU, atau kepailitan sesuai nilai dan kompleksitas utang.',
    ],
    questions: [
      'Apakah ada pengakuan utang atau perjanjian tertulis yang mengatur bunga dan jatuh tempo?',
      'Apakah utang dijamin dengan hak tanggungan, fidusia, atau jaminan pribadi?',
      'Apakah terdapat kreditor lain dan apakah debitor masih menjalankan usaha?',
    ],
    references: [
      {
        title: 'UU No. 37 Tahun 2004 tentang Kepailitan dan Penundaan Kewajiban Pembayaran Utang',
        article: 'Pasal 2, 3, 222, 223',
        note: 'Syarat kepailitan dan PKPU, termasuk syarat kreditor dan utang.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 4 Tahun 1996 tentang Hak Tanggungan',
        article: 'Pasal 1, 6, 11, 14',
        note: 'Kedudukan kreditor pemegang hak tanggungan dan tata cara eksekusi.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 42 Tahun 1999 tentang Jaminan Fidusia',
        article: 'Pasal 1, 4, 15, 29',
        note: 'Pembebanan fidusia, pendaftaran, dan eksekusi jaminan.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
  {
    id: 'umum',
    area: 'Informasi Hukum Umum',
    label: 'Persoalan hukum yang belum terklasifikasi',
    keywords: [],
    opening:
      'Agar gambaran awal lebih tepat, perlu dipastikan terlebih dahulu inti persoalannya: apakah menyangkut perjanjian, kepemilikan, hubungan kerja, keluarga, atau tindakan pihak lain yang merugikan Anda.',
    considerations: [
      'Setiap persoalan hukum memiliki jalur penyelesaian yang berbeda. Menentukan jalur yang tepat sejak awal menghemat waktu dan biaya.',
      'Dokumen dan kronologi merupakan fondasi analisis. Tanpa keduanya, penilaian hanya bersifat umum.',
      'Tenggat waktu sering menentukan. Beberapa upaya hukum memiliki batas waktu yang tidak dapat diperpanjang.',
    ],
    steps: [
      'Tuliskan kronologi singkat dengan tanggal dan pihak yang terlibat.',
      'Kumpulkan dokumen yang relevan, termasuk komunikasi tertulis.',
      'Tentukan hasil yang Anda harapkan: penyelesaian damai, ganti rugi, atau pembelaan hak.',
    ],
    questions: [
      'Apa inti persoalan yang ingin Anda selesaikan?',
      'Siapa pihak yang terlibat dan apa hubungan Anda dengannya?',
      'Apakah ada dokumen atau tenggat waktu yang perlu diperhatikan?',
    ],
    references: [
      {
        title: 'UU No. 18 Tahun 2003 tentang Advokat',
        article: 'Pasal 1, 18',
        note: 'Peran advokat dan kerahasiaan hubungan advokat dengan klien.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
      {
        title: 'UU No. 48 Tahun 2009 tentang Kekuasaan Kehakiman',
        article: 'Pasal 1 – 5',
        note: 'Penyelenggaraan kekuasaan kehakiman dan asas peradilan.',
        source: 'JDIH BPK RI',
        url: PERATURAN,
      },
    ],
  },
];

export function findKnowledgeByArea(area: string): KnowledgeEntry {
  return (
    LEGAL_KNOWLEDGE.find((entry) => entry.area === area) ||
    LEGAL_KNOWLEDGE[LEGAL_KNOWLEDGE.length - 1]
  );
}
