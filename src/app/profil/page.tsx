export default function ProfilPage() {
  return (
    <div>
      <section className="bg-sand-100/80">
        <div className="container-legal py-12 lg:py-16">
          <p className="eyebrow">Profil Kantor</p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.14] text-legal-900 sm:text-5xl">
            Kusuma Nusantara Law Office
          </h1>
          <p className="mt-5 max-w-3xl text-[15.5px] leading-[1.9] text-legal-800/75">
            Kantor hukum berbasis di Jakarta Selatan yang mendampingi perusahaan dan perseorangan
            dengan pendekatan hukum yang tertib, bahasa yang lugas, dan pertimbangan yang realistis.
          </p>
        </div>
      </section>

      <section className="container-legal py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">Tentang kami</p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.16] text-legal-900 sm:text-4xl">
              Tegas pada prinsip. Manusiawi dalam cara.
            </h2>
            <div className="prose-legal mt-6">
              <p>
                Kusuma Nusantara Law Office dibentuk untuk menjawab kebutuhan klien yang menginginkan
                penilaian hukum yang jujur. Kami tidak menjual optimisme, kami menilai risiko.
              </p>
              <p>
                Setiap penanganan dimulai dari membaca fakta apa adanya, menelaah peraturan yang
                berlaku, dan menentukan jalur yang paling masuk akal untuk mencapai tujuan klien.
                Bila jalur litigasi perlu ditempuh, kami mempersiapkannya dengan cermat. Bila
                penyelesaian damai lebih realistis, kami usahakan dengan terukur.
              </p>
              <p>
                Kami menempatkan kerahasiaan, integritas, dan ketelitian sebagai syarat kerja, bukan
                pelengkap.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              {
                title: 'Tegas pada prinsip',
                body: 'Kami menyampaikan posisi hukum apa adanya, termasuk risiko yang tidak nyaman didengar.',
              },
              {
                title: 'Manusiawi dalam cara',
                body: 'Di balik berkas ada keluarga, pekerjaan, dan masa depan. Bahasa kami disesuaikan, tanpa kehilangan ketegasan.',
              },
              {
                title: 'Rahasia yang dijaga',
                body: 'Akses berkas dibatasi dan komunikasi tunduk pada kode etik advokat Indonesia.',
              },
              {
                title: 'Solutif dan terukur',
                body: 'Kami menilai biaya, waktu, dan efektivitas dari setiap opsi sebelum merekomendasikan tindakan.',
              },
            ].map((item) => (
              <article key={item.title} className="border border-legal-900/10 bg-white/80 p-6 shadow-legal">
                <h3 className="font-serif text-xl text-legal-900">{item.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-legal-800/75">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
