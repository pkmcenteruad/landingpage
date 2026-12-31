export const DEFAULT_COMPETITIONS = [
  {
    id: 'pkm',
    title: 'PKM',
    fullName: 'Program Kreativitas Mahasiswa',
    departmentId: 'pkm',
    departmentName: 'PKM',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
    summary:
      'Program inovasi nasional dari Belmawa Kemdiktisaintek untuk riset, pengabdian, kewirausahaan, dan karsa cipta mahasiswa.',
    description:
      'Program Kreativitas Mahasiswa (PKM) mewadahi potensi akademik, daya cipta, serta kepekaan sosial mahasiswa melalui skema pendanaan dan insentif hingga menuju Pekan Ilmiah Mahasiswa Nasional (PIMNAS).',
    fields: [
      'PKM-RE (Riset Eksakta) & PKM-RSH (Riset Sosial Humaniora)',
      'PKM-K (Kewirausahaan) & PKM-PM (Pengabdian Masyarakat)',
      'PKM-PI (Penerapan Iptek) & PKM-KC (Karsa Cipta)',
      'PKM-KI (Karya Inovatif), PKM-VGK, PKM-GFT, & PKM-AI'
    ],
    requirements: [
      'Mahasiswa aktif program D3, D4, atau S1 yang terdaftar di PDDikti.',
      'Tim beranggotakan 3 hingga 5 mahasiswa (lintas prodi dianjurkan).',
      'Memiliki dosen pendamping yang terdaftar resmi.',
      'Proposal mengikuti sistematika buku panduan terbaru.'
    ],
    timeline: [
      { phase: 'Sosialisasi & Klinik Ide', date: 'Januari – Februari' },
      { phase: 'Seleksi Internal UAD', date: 'Maret' },
      { phase: 'Pengumuman Pendanaan', date: 'April – Mei' },
      { phase: 'PKP2 & PIMNAS', date: 'Agustus – Oktober' }
    ],
    guideUrl: '#panduan-pkm'
  },
  {
    id: 'ppko',
    title: 'PPKO',
    fullName: 'Program Penguatan Kapasitas Organisasi Kemahasiswaan',
    departmentId: 'pm',
    departmentName: 'PM',
    image:
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80',
    summary:
      'Program pengabdian dan pemberdayaan desa oleh organisasi kemahasiswaan secara terukur dan berkelanjutan.',
    description:
      'PPKO (PPK Ormawa) mengintegrasikan peran BEM, HIMAPRODI, dan UKM dalam merancang solusi pemberdayaan desa seperti desa wisata, desa digital, rumah sampah digital, hingga kesehatan masyarakat.',
    fields: [
      'Desa Wisata & Desa Kreatif',
      'Desa Cerdas / Desa Digital',
      'Rumah Sampah Digital & Lingkungan',
      'Desa Sehat, Sanggar Tani Muda, & Sekolah Perempuan'
    ],
    requirements: [
      'Pengusul adalah Organisasi Kemahasiswaan (Ormawa) resmi yang aktif di UAD.',
      'Tim terdiri atas 10 hingga 15 mahasiswa dengan minimal 1 dosen pendamping.',
      'Memiliki surat kesediaan kerja sama dari mitra desa atau kelurahan.'
    ],
    timeline: [
      { phase: 'Subproposal & Seleksi Internal', date: 'Februari – Maret' },
      { phase: 'Visitasi & Pengumuman Pendanaan', date: 'Mei' },
      { phase: 'Pelaksanaan di Desa Mitra', date: 'Juni – Oktober' },
      { phase: 'Abdidaya Ormawa', date: 'November' }
    ],
    guideUrl: '#panduan-ppko'
  },
  {
    id: 'satria-data',
    title: 'Satria Data',
    fullName: 'Statistika Ria dan Festival Sains Data',
    departmentId: 'saintek',
    departmentName: 'Saintek',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    summary:
      'Kompetisi statistika dan sains data nasional untuk analisis big data, pemodelan prediktif, dan infografis data.',
    description:
      'Satria Data melatih kemampuan analitik mahasiswa dalam mengolah data riil, membangun model statistik, dan menyajikan temuan secara visual serta komunikatif.',
    fields: [
      'National Statistics Competition (NSC)',
      'Statistics Essay Competition (SEC)',
      'Statistics Infographic Competition (SIC)',
      'Big Data Challenge (BDC)'
    ],
    requirements: [
      'Mahasiswa aktif program sarjana atau diploma.',
      'Kategori individu (NSC) atau tim maksimal 3 orang (SEC, SIC, BDC).',
      'Menguasai dasar pengolahan data, pemodelan, atau visualisasi.'
    ],
    timeline: [
      { phase: 'Pendaftaran & Pelatihan Data', date: 'April – Mei' },
      { phase: 'Babak Penyisihan', date: 'Juni – Juli' },
      { phase: 'Babak Final', date: 'Agustus' }
    ],
    guideUrl: '#panduan-satria-data'
  },
  {
    id: 'gemastik',
    title: 'Gemastik',
    fullName: 'Pagelaran Mahasiswa Nasional Bidang TIK',
    departmentId: 'saintek',
    departmentName: 'Saintek',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    summary:
      'Kompetisi nasional bidang Teknologi Informasi dan Komunikasi meliputi pemrograman, keamanan siber, dan rekayasa aplikasi.',
    description:
      'GEMASTIK bertujuan meningkatkan kompetensi mahasiswa dalam mengembangkan serta memanfaatkan teknologi informasi dan komunikasi untuk menjawab tantangan industri dan masyarakat.',
    fields: [
      'Pemrograman (Competitive Programming)',
      'Keamanan Siber (Cyber Security)',
      'Penambangan Data (Data Mining)',
      'Desain Pengalaman Pengguna (UX Design)',
      'Animasi & Karya Tulis Ilmiah TIK',
      'Pengembangan Aplikasi Permainan & Perangkat Lunak',
      'Kota Cerdas & Piranti Cerdas / IoT'
    ],
    requirements: [
      'Mahasiswa aktif program sarjana atau diploma dari UAD.',
      'Setiap tim terdiri atas maksimal 3 mahasiswa.',
      'Satu mahasiswa hanya boleh menjadi ketua pada satu divisi lomba.'
    ],
    timeline: [
      { phase: 'Pendaftaran & Seleksi Internal', date: 'Mei – Juni' },
      { phase: 'Babak Penyisihan Daring', date: 'Juli – Agustus' },
      { phase: 'Babak Final Nasional', date: 'September – Oktober' }
    ],
    guideUrl: '#panduan-gemastik'
  },
  {
    id: 'lidm',
    title: 'LIDM',
    fullName: 'Lomba Inovasi Digital Mahasiswa',
    departmentId: 'saintek',
    departmentName: 'Saintek',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    summary:
      'Kompetisi inovasi digital pendidikan yang memadukan pedagogi, teknologi informasi, multimedia, dan literasi digital.',
    description:
      'LIDM mendorong mahasiswa lintas disiplin menciptakan solusi pembelajaran digital, poster edukatif, video kreatif, serta mikro-pembelajaran yang relevan dengan kebutuhan pendidikan saat ini.',
    fields: [
      'Inovasi Teknologi Digital Pendidikan',
      'Inovasi Pembelajaran Digital Pendidikan',
      'Video Digital Pendidikan',
      'Poster Digital Pendidikan',
      'Microteaching Digital'
    ],
    requirements: [
      'Mahasiswa aktif jenjang S1, D4, atau D3 dari UAD.',
      'Jumlah anggota tim 3 hingga 4 mahasiswa sesuai divisi.',
      'Karya orisinal dan belum pernah menjuarai kompetisi serupa.'
    ],
    timeline: [
      { phase: 'Pengembangan Ide & Karya', date: 'Februari – Maret' },
      { phase: 'Seleksi Internal Kampus', date: 'April' },
      { phase: 'Babak Final Nasional', date: 'Juni' }
    ],
    guideUrl: '#panduan-lidm'
  },
  {
    id: 'p2mw',
    title: 'P2MW',
    fullName: 'Program Pembinaan Mahasiswa Wirausaha',
    departmentId: 'kwu',
    departmentName: 'KWU',
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
    summary:
      'Program pembinaan dan bantuan modal usaha bagi tim mahasiswa dengan rintisan bisnis maupun usaha bertumbuh.',
    description:
      'P2MW memperkuat ekosistem kewirausahaan perguruan tinggi melalui bantuan dana usaha, pendampingan mentor, dan pelatihan manajemen bisnis agar mahasiswa mampu membangun usaha yang berkelanjutan.',
    fields: [
      'Makanan dan Minuman',
      'Budidaya',
      'Industri Kreatif, Seni, Budaya dan Pariwisata',
      'Jasa dan Perdagangan',
      'Manufaktur dan Teknologi Terapan',
      'Bisnis Digital'
    ],
    requirements: [
      'Mahasiswa aktif sarjana atau vokasi maksimal semester 7 saat pengusulan.',
      'Setiap kelompok terdiri atas 3 hingga 5 mahasiswa dengan satu ketua tim.',
      'Usaha termasuk kategori Tahapan Awal atau Tahapan Bertumbuh.',
      'Tidak sedang menerima pendanaan sejenis pada tahun berjalan.'
    ],
    timeline: [
      { phase: 'Lokakarya Model Bisnis', date: 'Februari' },
      { phase: 'Seleksi Internal Universitas', date: 'Maret' },
      { phase: 'Pengumuman Penerima Bantuan', date: 'Mei' },
      { phase: 'Pelaksanaan & Laporan Kemajuan', date: 'Juni – Oktober' }
    ],
    guideUrl: '#panduan-p2mw'
  },
  {
    id: 'kbmk',
    title: 'KBMK',
    fullName: 'Kompetisi Mahasiswa Nasional Bidang Ilmu Bisnis, Manajemen, dan Keuangan',
    departmentId: 'kwu',
    departmentName: 'KWU',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    summary:
      'Ajang nasional analisis perencanaan bisnis, riset investasi, audit investigatif, dan komersialisasi riset.',
    description:
      'KBMK menantang mahasiswa mengintegrasikan teori dan praktik bisnis, manajemen, serta keuangan melalui studi kasus aktual, makalah ilmiah, dan presentasi di tingkat nasional.',
    fields: [
      'Perencanaan Bisnis',
      'Riset Investasi',
      'Keuangan Audit Investigatif',
      'Komersialisasi Riset dan Teknologi Tepat Guna',
      'Penulisan Karya Tulis Ilmiah'
    ],
    requirements: [
      'Mahasiswa aktif program S1, D4, atau D3 terdaftar di PDDikti.',
      'Setiap peserta hanya diperbolehkan mengikuti 1 kategori kompetisi.',
      'Tim dapat berasal dari lintas program studi dengan dosen pembimbing resmi.'
    ],
    timeline: [
      { phase: 'Sosialisasi & Seleksi Internal', date: 'Mei – Juni' },
      { phase: 'Unggah Makalah & Video Presentasi', date: 'Juli – Agustus' },
      { phase: 'Semifinal & Grand Final Nasional', date: 'September – Oktober' }
    ],
    guideUrl: '#panduan-kbmk'
  }
];
