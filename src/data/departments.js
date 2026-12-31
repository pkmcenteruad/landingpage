export const DEFAULT_DEPARTMENTS = [
  {
    id: 'pengurus-harian',
    name: 'Pengurus Harian',
    badge: 'Inti · Koordinasi',
    thumbnail:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Pengarah kebijakan, administrasi organisasi, serta koordinasi lintas departemen bersama BIMAWA UAD.',
    fullDesc:
      'Pengurus Harian mengoordinasikan tata kelola internal, persuratan resmi, penjadwalan program kerja tahunan, dan sinergi seluruh departemen PKM Center Universitas Ahmad Dahlan dengan BIMAWA serta fakultas.',
    jobDesc: [
      'Menyusun arah kebijakan umum dan kalender program kerja PKM Center UAD.',
      'Mengelola administrasi kesekretariatan, keuangan, dan laporan kegiatan.',
      'Menjadi penghubung utama antara pengurus, BIMAWA UAD, dan pimpinan fakultas.',
      'Melakukan evaluasi kinerja berkala terhadap setiap departemen.'
    ],
    members: [
      { name: 'Arif Rahman', role: 'Ketua Umum', prodi: 'Informatika · FTI' },
      { name: 'Salsabila Putri', role: 'Wakil Ketua', prodi: 'Manajemen · FEB' },
      { name: 'Nadia Kartika', role: 'Sekretaris Umum', prodi: 'Ilmu Komunikasi · FSBK' },
      { name: 'Rendi Kurniawan', role: 'Bendahara Umum', prodi: 'Akuntansi · FEB' }
    ],
    competitionIds: []
  },
  {
    id: 'pkm',
    name: 'PKM (Program Kreativitas Mahasiswa)',
    badge: 'Aktif · 1 Lomba',
    thumbnail:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Pembinaan menyeluruh skema PKM dari penjaringan ide, klinik proposal, hingga persiapan PIMNAS.',
    fullDesc:
      'Departemen PKM berfokus mengawal seluruh rangkaian Program Kreativitas Mahasiswa, mulai dari sosialisasi lintas fakultas, seleksi internal universitas, pendampingan reviewer, hingga persiapan PKP2 dan PIMNAS.',
    jobDesc: [
      'Menyelenggarakan sosialisasi panduan PKM terbaru di tiap fakultas.',
      'Mengelola klinik ide, review proposal internal, dan pendampingan administrasi unggah.',
      'Mengoordinasikan dosen pendamping serta reviewer internal UAD.',
      'Memantau progres tim yang didanai menuju PKP2 dan PIMNAS.'
    ],
    members: [
      { name: 'Aulia Putri', role: 'Kepala Departemen', prodi: 'Farmasi · FF' },
      { name: 'Bagas Saputra', role: 'Koordinator Klinik Proposal', prodi: 'Pend. Bahasa Inggris · FKIP' },
      { name: 'Dina Lestari', role: 'Koordinator Pendampingan', prodi: 'Psikologi · FPsi' }
    ],
    competitionIds: ['pkm']
  },
  {
    id: 'pm',
    name: 'PM (Pengabdian Masyarakat)',
    badge: 'Aktif · 1 Lomba',
    thumbnail:
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Pendampingan Ormawa dan tim pengabdian dalam perancangan program pemberdayaan desa berkelanjutan.',
    fullDesc:
      'Departemen PM (Pengabdian Masyarakat) mendampingi BEM, HIMAPRODI, dan UKM dalam menyiapkan subproposal, kemitraan desa, serta pelaporan Program Penguatan Kapasitas Organisasi Kemahasiswaan (PPKO).',
    jobDesc: [
      'Menyosialisasikan skema dan ketentuan PPKO kepada seluruh Ormawa UAD.',
      'Mendampingi penyusunan subproposal serta surat kerja sama desa mitra.',
      'Melaksanakan monitoring lapangan dan evaluasi luaran program pemberdayaan.'
    ],
    members: [
      { name: 'Ilham Saputra', role: 'Kepala Departemen', prodi: 'Kesehatan Masyarakat · FKM' },
      { name: 'Ratna Dewi', role: 'Koordinator Kemitraan Desa', prodi: 'Agroteknologi · FTI' },
      { name: 'Bayu Prakoso', role: 'Koordinator Pendampingan Ormawa', prodi: 'Hukum · FH' }
    ],
    competitionIds: ['ppko']
  },
  {
    id: 'kwu',
    name: 'KWU',
    badge: 'Aktif · 2 Lomba',
    thumbnail:
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Pendampingan bisnis, manajemen, keuangan, dan wirausaha mahasiswa untuk P2MW serta KBMK.',
    fullDesc:
      'Departemen KWU (Kewirausahaan) membina rintisan usaha dan kompetensi analisis bisnis mahasiswa untuk bersaing pada pendanaan P2MW dan kompetisi nasional bidang bisnis, manajemen, serta keuangan (KBMK).',
    jobDesc: [
      'Mengadakan lokakarya model bisnis, keuangan, dan validasi pasar bagi tim P2MW.',
      'Memfasilitasi pelatihan studi kasus investasi, perencanaan bisnis, dan audit untuk KBMK.',
      'Melaksanakan kurasi internal serta menghubungkan tim dengan mentor praktisi.'
    ],
    members: [
      { name: 'Hendra Wijaya', role: 'Kepala Departemen', prodi: 'Manajemen · FEB' },
      { name: 'Intan Permata', role: 'Koordinator P2MW', prodi: 'Akuntansi · FEB' },
      { name: 'Raka Mahendra', role: 'Koordinator KBMK', prodi: 'Ekonomi Pembangunan · FEB' }
    ],
    competitionIds: ['p2mw', 'kbmk']
  },
  {
    id: 'saintek',
    name: 'Saintek',
    badge: 'Aktif · 3 Lomba',
    thumbnail:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Pembinaan inovasi sains data, TIK, dan teknologi pendidikan untuk Satria Data, Gemastik, serta LIDM.',
    fullDesc:
      'Departemen Saintek menangani penjaringan talenta, mentoring teknis, dan seleksi internal universitas bagi kompetisi berbasis teknologi informasi, statistika, dan inovasi digital pendidikan.',
    jobDesc: [
      'Menyusun sesi mentoring teknis untuk delegasi Satria Data, Gemastik, dan LIDM.',
      'Melaksanakan seleksi internal universitas dan simulasi presentasi purwarupa.',
      'Berkoordinasi dengan FTI, FAST, dan FKIP dalam pemetaan talenta mahasiswa.'
    ],
    members: [
      { name: 'Rizky Pratama', role: 'Kepala Departemen', prodi: 'Informatika · FTI' },
      { name: 'Nadia Aulia', role: 'Koordinator Gemastik', prodi: 'Sistem Informasi · FAST' },
      { name: 'Fajar Nugroho', role: 'Koordinator LIDM', prodi: 'Teknik Elektro · FTI' },
      { name: 'Siti Rahmawati', role: 'Koordinator Satria Data', prodi: 'Matematika · FAST' }
    ],
    competitionIds: ['satria-data', 'gemastik', 'lidm']
  },
  {
    id: 'humas-desain',
    name: 'Humas Desain (HD)',
    badge: 'Pendukung · Publikasi',
    thumbnail:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Pengelolaan identitas visual, komunikasi publik, dokumentasi kegiatan, dan kanal informasi resmi.',
    fullDesc:
      'Humas Desain (HD) menjaga konsistensi komunikasi visual serta memastikan seluruh informasi pendaftaran, jadwal pembinaan, dan capaian prestasi mahasiswa UAD tersampaikan secara cepat dan rapi.',
    jobDesc: [
      'Mengelola publikasi media sosial, website, dan hubungan masyarakat PKM Center UAD.',
      'Memproduksi materi desain pengumuman, infografis panduan, dan liputan prestasi.',
      'Mendokumentasikan rangkaian sosialisasi, klinik proposal, dan pelepasan delegasi.'
    ],
    members: [
      { name: 'Clarissa Devina', role: 'Kepala Departemen', prodi: 'Desain Komunikasi Visual · FSBK' },
      { name: 'Yoga Pratama', role: 'Koordinator Humas', prodi: 'Sastra Indonesia · FSBK' },
      { name: 'Farhan Hakim', role: 'Koordinator Desain', prodi: 'Informatika · FTI' }
    ],
    competitionIds: []
  }
];
