export interface NavItem {
  id: string;
  label: string;
  accent: string;
}

export interface RolePillar {
  id: string;
  code: string;
  icon: string;
  title: string;
  description: string;
  accent: string;
  highlightCategories: string[];
}

export interface ToolCategory {
  category: string;
  items: string;
  color: string;
}

export interface ProjectItem {
  level: string;
  badge: string;
  role: string;
  title: string;
  bannerText?: string;
  image?: string;
  description: string;
  stack: string;
  github: string;
  accent: string;
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  bullets: string[];
  color: string;
}

export interface CertificateItem {
  num: string;
  title: string;
  issuer: string;
  date: string;
  badgeText: string;
  color: string;
  textColor?: string;
  highlight?: boolean;
  credentialId?: string;
  image?: string;
}

export interface ContactLink {
  id: string;
  label: string;
  href: string;
  external: boolean;
  variant: 'green' | 'blue' | 'social';
}

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Rafal Rialdi',
    role: 'Full Stack Developer',
    tagline: 'Saya membangun web yang cepat, rapi, dan benar-benar dipakai.',
    heroBio:
      'Mahasiswa semester 5 Universitas Pamulang dengan latar belakang bisnis dan sales, sehingga saya memahami kebutuhan pengguna dan bisnis, bukan hanya kodenya.',
    heroPhoto: asset('pemateri-mts.jpg'),
    heroCaption: 'UNPAM SEMESTER 5 · BERBASIS TARGET & DAMPAK PENGGUNA',
    aboutBio:
      'Halo, saya Rafal Rialdi, mahasiswa semester 5 di Universitas Pamulang. Saya mengerjakan frontend, backend, sampai deployment, dan terbiasa membangun aplikasi nyata dengan REST API dan autentikasi JWT — dari sistem absensi QR dengan validasi GPS sampai perpustakaan digital untuk sekolah.',
    visionEyebrow: 'LATAR BELAKANG BISNIS & SALES',
    visionText:
      'Sebelum fokus ke pengembangan web, saya mengurus bisnis fashion Ohio (2019–2023) dan bekerja sebagai sales di PT Infonet Mitra Sejati (2023–2024) dengan target penjualan hingga Rp200 juta per bulan. Pengalaman itu membiasakan saya bekerja berbasis target, memikirkan manfaat bagi pengguna, serta aktif berbagi ilmu sebagai pemateri.',
    aboutPhoto: asset('elibrarya-handover-clean.jpg'),
    aboutCaption: 'SERAH TERIMA E-LIBRARYA · MTS AL-FALAH KLENDER',
    dinoSpeech: '"Dari bisnis & sales ke full stack web!"',
    contactPhoto: asset('rafal-portrait.jpg'),
  },

  navItems: [
    { id: 'about', label: 'Tentang', accent: '#2464e8' },
    { id: 'skills', label: 'Keahlian', accent: '#ea4335' },
    { id: 'projects', label: 'Project', accent: '#fbbc05' },
    { id: 'timeline', label: 'Pengalaman', accent: '#34a853' },
    { id: 'certificates', label: 'Sertifikat', accent: '#2464e8' },
    { id: 'contact', label: 'Kontak', accent: '#34a853' },
  ] as NavItem[],

  tickerItems: [
    'FRONTEND',
    'BACKEND',
    'REST API',
    'JWT',
    'REACT',
    'DOCKER',
    'MYSQL',
    'PEMATERI',
  ],

  pillars: [
    {
      id: 'frontend',
      code: 'PERAN 01',
      icon: '</>',
      title: 'Frontend Developer',
      description:
        'Antarmuka cepat, responsif HP, dan interaktif dengan React, Vite, dan sistem desain rapi.',
      accent: '#2464e8',
      highlightCategories: ['BAHASA PEMROGRAMAN', 'FRONTEND', 'DESAIN UI/UX'],
    },
    {
      id: 'backend',
      code: 'PERAN 02',
      icon: 'API',
      title: 'Backend Developer',
      description:
        'REST API terstruktur dengan autentikasi JWT, Socket.IO realtime, dan database MySQL/Supabase.',
      accent: '#34a853',
      highlightCategories: ['BACKEND & REALTIME', 'DATABASE'],
    },
    {
      id: 'fullstack',
      code: 'PERAN 03 & 04',
      icon: 'DEV',
      title: 'Full Stack & Pemateri',
      description:
        'End-to-end deployment (Docker, Vercel, Railway) serta aktif berbagi ilmu di sesi pengabdian & mentoring.',
      accent: '#ea4335',
      highlightCategories: ['DEPLOYMENT & INFRA', 'VERSION CONTROL & CI/CD', 'EDITOR & WORKFLOW AI'],
    },
  ] as RolePillar[],

  tools: [
    { category: 'BAHASA PEMROGRAMAN', items: 'JavaScript · TypeScript · SQL', color: '#2464e8' },
    { category: 'FRONTEND', items: 'React · Vite · Next.js', color: '#2464e8' },
    { category: 'BACKEND & REALTIME', items: 'Express · REST API · JWT · Socket.IO · Midtrans', color: '#34a853' },
    { category: 'DATABASE', items: 'MySQL · Aiven · Supabase · DBeaver', color: '#34a853' },
    { category: 'DEPLOYMENT & INFRA', items: 'Docker · Vercel · Render · Railway · GitHub Pages', color: '#ea4335' },
    { category: 'VERSION CONTROL & CI/CD', items: 'Git · GitHub · GitHub Actions', color: '#ea4335' },
    { category: 'EDITOR & WORKFLOW AI', items: 'VS Code · Antigravity · OpenCode · 9router · n8n', color: '#172d43' },
    { category: 'DESAIN UI/UX', items: 'Figma · Figcraft · Google Stitch', color: '#172d43' },
  ] as ToolCategory[],

  projects: [
    {
      level: 'LEVEL 01',
      badge: 'QR',
      role: 'FULL STACK DEVELOPER',
      title: 'AbsensiQR',
      bannerText: 'QR + CAMERA + GPS + CHAT',
      description:
        'Aplikasi absensi karyawan berbasis scan QR statis dengan foto kamera, validasi lokasi GPS, sesi & rekap kehadiran admin, serta chat realtime admin–karyawan.',
      stack: 'React · Vite · Express · REST API · JWT · MySQL · Socket.IO · Supabase Storage',
      github: 'https://github.com/rafalrialdi/AbsensiQR',
      accent: '#2464e8',
      featured: true,
    },
    {
      level: 'LEVEL 02',
      badge: 'AI',
      role: 'FULL STACK DEVELOPER',
      title: 'TYPOKU',
      bannerText: 'TYPO · PARAFRASE · TRANSLATE',
      description:
        'Platform asisten penulisan akademik 3-in-1 (cek typo, parafrase, terjemahan) dengan API key pengguna sendiri, REST API JWT, MySQL Aiven, dan Docker.',
      stack: 'React · Vite · Express · REST API · JWT · Aiven · Docker · Midtrans / Payment Gateway',
      github: 'https://github.com/rafalrialdi/TYPOKU',
      accent: '#34a853',
      featured: true,
    },
    {
      level: 'LEVEL 03',
      badge: 'LIB',
      role: 'FULL STACK DEVELOPER · PROJECT NYATA SEKOLAH',
      title: 'E-Librarya MTs Al-Falah',
      image: asset('demo-elibrarya.jpg'),
      description:
        'Sistem perpustakaan digital untuk MTs Al-Falah Klender (katalog, pencarian buku, manajemen anggota & peminjaman) dengan Vanilla JS ringan & REST API JWT.',
      stack: 'JavaScript · Express · REST API · JWT · MySQL',
      github: 'https://github.com/rafalrialdi/E-Librarya',
      accent: '#ea4335',
      featured: true,
    },
    {
      level: 'LEVEL 04',
      badge: 'CMS',
      role: 'FRONTEND DEVELOPER',
      title: 'Jelajah Tangsel',
      description:
        'Panduan wisata ruang hijau Kota Tangerang Selatan dengan galeri foto, dikelola penuh lewat Sveltia CMS tanpa coding dan auto-deploy GitHub Actions.',
      stack: 'React · Vite · Sveltia CMS · GitHub Pages',
      github: 'https://github.com/rafalrialdi/wisata-tangsel',
      accent: '#2464e8',
    },
    {
      level: 'LEVEL 05',
      badge: 'CIV',
      role: 'FULL STACK DEVELOPER',
      title: 'Lapor Depok',
      description:
        'Aplikasi web pelaporan pengaduan masyarakat Kota Depok dengan pantauan status tindak lanjut transparan, REST API JWT terpisah, dan dukungan Docker.',
      stack: 'React · Vite · REST API · JWT · Docker',
      github: 'https://github.com/rafalrialdi/LAPOR-DEPOK',
      accent: '#34a853',
    },
    {
      level: 'LEVEL 06',
      badge: 'SHOP',
      role: 'FRONTEND DEVELOPER',
      title: 'Toko Bunga Online',
      description:
        'Toko online bunga dengan katalog produk rapi dan panel admin Sveltia CMS agar pemilik dapat mengelola produk sendiri tanpa bantuan developer.',
      stack: 'React · Vite · Sveltia CMS',
      github: 'https://github.com/rafalrialdi/rafalrialdi.github.io',
      accent: '#ea4335',
    },
    {
      level: 'LEVEL 07',
      badge: 'HACK',
      role: 'FULL STACK DEVELOPER · HACKATHON UNPAM',
      title: 'Course Bahasa Pemrograman',
      description:
        'Website belajar bahasa pemrograman untuk pemula yang dibangun bersama tim saat hackathon Universitas Pamulang dan dipresentasikan langsung di hadapan juri.',
      stack: 'PHP · REST API',
      github: 'https://github.com/rafalrialdi/COURSE-BAHASA-PEMROGRAMAN',
      accent: '#2464e8',
    },
  ] as ProjectItem[],

  experiences: [
    {
      period: '2023 – 2024 · JAKARTA',
      role: 'Sales',
      company: 'PT Infonet Mitra Sejati',
      summary: 'Menjual produk IT di perusahaan distribusi dan retail teknologi.',
      bullets: [
        'Mencapai target penjualan hingga Rp200 juta per bulan',
        'Menjalin hubungan dengan pelanggan dan memahami kebutuhan mereka',
        'Melatih komunikasi, negosiasi, dan kerja berbasis target',
      ],
      color: '#2464e8',
    },
    {
      period: '2019 – 2023 · 4 TAHUN OPERASIONAL',
      role: 'Pengelola Bisnis Fashion',
      company: 'Ohio',
      summary:
        'Mengurus bisnis penjualan pakaian bernama Ohio dari penjualan, layanan pelanggan, sampai operasional harian.',
      bullets: [
        'Menjalankan penjualan produk fashion secara berkelanjutan',
        'Mengelola stok, pesanan, dan hubungan dengan pelanggan',
        'Belajar membaca tren pasar dan kebutuhan pembeli',
      ],
      color: '#34a853',
    },
  ] as ExperienceItem[],

  certificates: [
    {
      num: '01',
      title: 'SQL (Intermediate)',
      issuer: 'HackerRank',
      date: '20 Nov 2026',
      badgeText: 'NOV 2026 · VERIFIED',
      color: '#34a853',
      highlight: true,
      credentialId: 'EAA15BABC6C7',
      image: asset('cert-hackerrank-sql.png'),
    },
    {
      num: '02',
      title: 'JavaScript Intermediate',
      issuer: 'Sololearn',
      date: '20 Sep 2026',
      badgeText: 'SEP 2026 · LIHAT',
      color: '#2464e8',
      credentialId: 'CC-KEAQAKTS',
      image: asset('cert-sololearn-js.jpg'),
    },
    {
      num: '03',
      title: 'Figma for UI/UX Design',
      issuer: 'MySkill Short Class',
      date: '3 Nov 2026',
      badgeText: 'NOV 2026 · LIHAT',
      color: '#ea4335',
      credentialId: '345371/UIX/LM/10/2039',
      image: asset('cert-myskill-figma.jpg'),
    },
    {
      num: '04',
      title: 'Intro to Software Engineering',
      issuer: 'RevoU Coding Camp',
      date: '30 Okt 2026',
      badgeText: 'OKT 2026 · LIHAT',
      color: '#172d43',
      credentialId: 'CCSE-261026-01-1-00004',
      image: asset('cert-revou-se.png'),
    },
    {
      num: '05',
      title: 'Website Development: Front End',
      issuer: 'MySkill Short Class',
      date: '24 Nov 2026',
      badgeText: 'NOV 2026 · LIHAT',
      color: '#fbbc05',
      textColor: '#172d43',
      credentialId: '355582/WEB/LM/11/2026',
      image: asset('cert-myskill-fe.jpg'),
    },
  ] as CertificateItem[],

  finaleTiles: [
    { letter: 'R', color: 'blue', bg: '#2464e8', rotate: '-3deg' },
    { letter: 'A', color: 'red', bg: '#ea4335', rotate: '2deg' },
    { letter: 'F', color: 'yellow', bg: '#fbbc05', rotate: '-1.5deg' },
    { letter: 'A', color: 'green', bg: '#34a853', rotate: '2.5deg' },
    { letter: 'L', color: 'blue', bg: '#2464e8', rotate: '-2deg' },
  ],

  contactLinks: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/62895603172431',
      external: true,
      variant: 'green',
    },
    {
      id: 'email',
      label: 'rafalrialdi71@gmail.com',
      href: 'mailto:rafalrialdi71@gmail.com',
      external: false,
      variant: 'blue',
    },
    {
      id: 'github',
      label: 'GitHub: @rafalrialdi',
      href: 'https://github.com/rafalrialdi',
      external: true,
      variant: 'social',
    },
    {
      id: 'instagram',
      label: 'IG: @rafalsxc',
      href: 'https://instagram.com/rafalsxc',
      external: true,
      variant: 'social',
    },
    {
      id: 'tiktok',
      label: 'TikTok: @plumbls',
      href: 'https://www.tiktok.com/@plumbls',
      external: true,
      variant: 'social',
    },
  ] as ContactLink[],
};
