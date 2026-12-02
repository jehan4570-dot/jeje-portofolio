export type ProjectCategory = 'semua' | 'aplikasi-web' | 'sistem-desain' | 'e-commerce';

export interface ProjectOutcome {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'semua'>;
  categoryLabel: string;
  sector: string;
  summary: string;
  image: string;
  aspectClass: string;
  featured?: boolean;
  role: string;
  duration: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  outcomes: ProjectOutcome[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  tools: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlight: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  organization: string;
  projectRef: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_studio_portrait_1796212668369.jpg';

export const KPI_METRICS = [
  { value: '7+ Tahun', label: 'Pengalaman Produk Digital' },
  { value: '34 Produk', label: 'Diluncurkan ke Produksi' },
  { value: '+148%', label: 'Rata-rata Kenaikan Konversi' },
  { value: '99,4%', label: 'Skor Performa Lighthouse' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'atlas-wealth',
    title: 'Atlas Treasury & Analitik Portofolio',
    client: 'PT Atlas Finansial Nusantara',
    year: '2026',
    category: 'aplikasi-web',
    categoryLabel: 'Aplikasi Web',
    sector: 'FinTech & Manajemen Aset',
    summary:
      'Platform pemantauan arus kas dan analisis risiko portofolio institusional dengan latensi render sub-16ms untuk 120.000 baris transaksi harian.',
    image: '/src/assets/images/project_atlas_fintech_1796212669001.jpg',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    featured: true,
    role: 'Lead Product Engineer',
    duration: '14 Minggu',
    challenge:
      'Tim analis investasi kesulitan membaca pergerakan likuiditas karena dasbor lama membutuhkan waktu muat lebih dari 6 detik dan memisahkan laporan ke empat tab berbeda.',
    solution:
      'Merancang ulang arsitektur informasi menjadi satu kanvas analitik terpadu dengan virtualisasi tabel, hierarki angka tabular yang tegas, dan filter kuartalan instan tanpa reload.',
    deliverables: [
      'Arsitektur Informasi & Wireframe',
      'Sistem Komponen Keuangan (42 Komponen)',
      'Aplikasi Web React & TypeScript',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Web Workers', 'Canvas Charts'],
    outcomes: [
      { label: 'Waktu Muat Awal', value: '0,8 dtk' },
      { label: 'Efisiensi Tugas Analis', value: '+62%' },
      { label: 'Adopsi Harian Tim', value: '96,5%' },
    ],
  },
  {
    id: 'arkadia-monograph',
    title: 'Arkadia Arsitektur & Arsip Monograf',
    client: 'Biro Arsitektur Arkadia',
    year: '2025',
    category: 'sistem-desain',
    categoryLabel: 'Sistem Desain',
    sector: 'Arsitektur & Editorial',
    summary:
      'Sistem desain editorial dan galeri arsip digital berbasis grid Swiss untuk menampilkan 180+ dokumentasi bangunan beton dan ruang publik.',
    image: '/src/assets/images/project_arkadia_arch_1796212670766.jpg',
    aspectClass: 'md:col-span-1 aspect-[4/3]',
    role: 'Principal UI Designer',
    duration: '8 Minggu',
    challenge:
      'Arsip karya arsitektur selama 15 tahun tersebar dalam PDF berat yang sulit diakses oleh jurnalis dan klien internasional melalui perangkat seluler.',
    solution:
      'Membangun bahasa visual monograf digital dengan tipografi terukur, indeks proyek kronologis yang cepat dipindai, dan penampil denah resolusi tinggi.',
    deliverables: [
      'Identitas Tipografi Digital',
      'Token Desain & Dokumentasi Figma',
      'Galeri Arsip Responsif',
    ],
    stack: ['Design Tokens', 'Figma', 'Next.js', 'CSS Grid', 'Image CDN'],
    outcomes: [
      { label: 'Permintaan Proyek Baru', value: '+84%' },
      { label: 'Durasi Kunjungan', value: '4m 18d' },
      { label: 'Ukuran Muat Halaman', value: '420 KB' },
    ],
  },
  {
    id: 'karsa-spatial-audio',
    title: 'Karsa Studio Kontroler Audio Spasial',
    client: 'Karsa Akustik Lab',
    year: '2025',
    category: 'sistem-desain',
    categoryLabel: 'Sistem Desain',
    sector: 'Audio & Perangkat Keras',
    summary:
      'Antarmuka pendamping desktop dan panel sentuh untuk kalibrasi ruang akustik dan pengendalian objek suara tiga dimensi secara waktu nyata.',
    image: '/src/assets/images/project_karsa_audio_1796212671184.jpg',
    aspectClass: 'md:col-span-1 aspect-[4/3]',
    role: 'Interaction Designer',
    duration: '10 Minggu',
    challenge:
      'Insinyur tata suara membutuhkan umpan balik visual yang akurat di ruang studio gelap tanpa silau berlebih namun tetap terbaca dari jarak dua meter.',
    solution:
      'Mengembangkan antarmuka kontras tinggi berbasis palet arang netral dengan penanda fokus kobalt, dial presisi, dan sinkronisasi langsung ke perangkat keras USB-HID.',
    deliverables: [
      'Panduan Ergonomi Studio Gelap',
      'Prototipe Interaksi 60fps',
      'Pustaka Kontrol Dial & Meter',
    ],
    stack: ['TypeScript', 'WebHID API', 'WebGL', 'Tailwind CSS'],
    outcomes: [
      { label: 'Akurasi Kalibrasi', value: '99,2%' },
      { label: 'Pengurangan Kesalahan Input', value: '-47%' },
      { label: 'Studio Mitra Pengguna', value: '28 Studio' },
    ],
  },
  {
    id: 'nusantara-collective',
    title: 'Nusantara Collective — Keramik & Kopi',
    client: 'Nusantara Artisan Group',
    year: '2024',
    category: 'e-commerce',
    categoryLabel: 'E-Commerce',
    sector: 'Ritel Kurasi & Kerajinan',
    summary:
      'Etalase niaga digital lintas perangkat untuk pengrajin keramik stoneware dan sangrai kopi spesialti dari Aceh hingga Flores.',
    image: '/src/assets/images/project_lokal_commerce_1796212671358.jpg',
    aspectClass: 'md:col-span-1 aspect-[4/3]',
    role: 'Product Designer & Frontend Lead',
    duration: '11 Minggu',
    challenge:
      'Tingkat pengabaian keranjang mencapai 68% akibat alur checkout lima langkah dan foto produk yang tidak menggambarkan tekstur asli keramik.',
    solution:
      'Menyederhanakan alur pembelian menjadi dua langkah bersih dengan kalkulasi ongkos kirim otomatis serta tata letak katalog editorial yang menonjolkan detail material.',
    deliverables: [
      'Riset Perjalanan Pembeli',
      'Antarmuka Toko & Checkout Instan',
      'Integrasi Pembayaran Lokal',
    ],
    stack: ['React', 'TypeScript', 'Stripe & QRIS', 'Tailwind CSS'],
    outcomes: [
      { label: 'Kenaikan Checkout Selesai', value: '+148%' },
      { label: 'Rata-rata Nilai Pesanan', value: '+34%' },
      { label: 'Tingkat Retensi 90 Hari', value: '41%' },
    ],
  },
  {
    id: 'terra-transit',
    title: 'Terra Transit — Telemetri Armada Listrik',
    client: 'Terra Mobilitas Kota',
    year: '2026',
    category: 'aplikasi-web',
    categoryLabel: 'Aplikasi Web',
    sector: 'Mobilitas & Transportasi',
    summary:
      'Pusat kendali rute bus listrik dan pemantauan baterai armada perkotaan yang memetakan 420 unit kendaraan secara serentak.',
    image: '/src/assets/images/project_terra_mobility_1796212670107.jpg',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    featured: true,
    role: 'Lead UI/UX & Frontend Architect',
    duration: '16 Minggu',
    challenge:
      'Operator ruang kendali kewalahan memantau peringatan baterai rendah dan keterlambatan koridor saat jam sibuk karena kepadatan sinyal visual yang seragam.',
    solution:
      'Menyusun hierarki peringatan berbasis tingkat urgensi yang terikat label teks eksplisit, peta koridor vektor yang bersih, dan panel detail armada sekali klik.',
    deliverables: [
      'Audit Alur Ruang Kendali',
      'Peta Koridor Interaktif',
      'Dasbor Telemetri Real-Time',
    ],
    stack: ['React', 'TypeScript', 'WebSockets', 'SVG Map Engine', 'Tailwind CSS'],
    outcomes: [
      { label: 'Respons Insiden Rute', value: '-54% Waktu' },
      { label: 'Ketepatan Jadwal Koridor', value: '94,8%' },
      { label: 'Armada Terhubung', value: '420 Unit' },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Strategi & Arsitektur Produk',
    description:
      'Memetakan masalah bisnis ke dalam alur kerja pengguna yang ringkas, terukur, dan bebas dari friksi navigasi yang tidak perlu.',
    tools: 'Riset Pengguna · Arsitektur Informasi · Pemetaan Alur',
  },
  {
    index: '02.',
    title: 'Desain Sistem & Antarmuka',
    description:
      'Membangun bahasa visual kohesif dengan token desain terstruktur, skala tipografi presisi, serta standar aksesibilitas WCAG AA.',
    tools: 'Figma · Design Tokens · Tipografi Editorial · Prototipe',
  },
  {
    index: '03.',
    title: 'Rekayasa Frontend Modern',
    description:
      'Menerjemahkan rancangan visual menjadi kode produksi yang bersih, modular, aman tipe data, dan konsisten di seluruh ukuran layar.',
    tools: 'React · TypeScript · Next.js · Tailwind CSS',
  },
  {
    index: '04.',
    title: 'Optimasi Performa & Interaksi',
    description:
      'Memastikan transisi antarmuka berjalan mulus di 60fps pada properti kompositor serta waktu muat awal di bawah satu detik.',
    tools: 'Core Web Vitals · Aksesibilitas · Pengujian E2E',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2023 – Sekarang',
    role: 'Principal Product Engineer',
    company: 'Studio Niskala Digital',
    location: 'Jakarta Selatan',
    highlight:
      'Memimpin tim lintas disiplin (desainer & pengembang) dalam meluncurkan 14 produk SaaS dan aplikasi finansial untuk pasar Asia Tenggara.',
  },
  {
    period: '2021 – 2023',
    role: 'Senior UI/UX Engineer',
    company: 'Karya Finansial Terbuka',
    location: 'Jakarta',
    highlight:
      'Merancang ulang sistem desain inti perusahaan dan memangkas waktu pengembangan fitur baru hingga 40% melalui pustaka komponen terpadu.',
  },
  {
    period: '2019 – 2021',
    role: 'Frontend Developer',
    company: 'Ruang Digital Kreatif',
    location: 'Bandung',
    highlight:
      'Mengembangkan situs editorial, galeri arsitektur, dan platform niaga cepat untuk klien ritel kurasi serta lembaga budaya.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Sebelum bekerja dengan Nadhif, tim analis kami butuh hampir tujuh detik hanya untuk membuka laporan kuartalan. Setelah arsitektur antarmuka dibangun ulang, seluruh proses terasa instan dan adopsi tim naik menjadi 96,5%.',
    name: 'Aditya Mahendra',
    role: 'VP of Product',
    organization: 'PT Atlas Finansial Nusantara',
    projectRef: 'Atlas Treasury',
  },
  {
    quote:
      'Nadhif memiliki kepekaan langka yang menjembatani ketelitian tipografi editorial dengan kualitas kode produksi. Tingkat penyelesaian checkout toko kami meningkat 148% dalam tiga bulan pertama peluncuran.',
    name: 'Larasati Kusuma',
    role: 'Direktur Pemasaran Digital',
    organization: 'Nusantara Artisan Group',
    projectRef: 'Nusantara Collective',
  },
];
