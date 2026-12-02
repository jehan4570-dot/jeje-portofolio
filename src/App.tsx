import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from 'lucide-react';
import {
  CAPABILITIES,
  EXPERIENCES,
  HERO_IMAGE,
  KPI_METRICS,
  PROJECTS,
  TESTIMONIALS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { SafeImage } from './components/SafeImage';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Karya' },
  { id: 'aplikasi-web', label: 'Aplikasi Web' },
  { id: 'sistem-desain', label: 'Sistem Desain' },
  { id: 'e-commerce', label: 'E-Commerce' },
];

const PROJECT_TYPES = [
  'Aplikasi Web & Dasbor',
  'Desain Sistem & UI/UX',
  'Etalase E-Commerce',
  'Audit Performa & Redesign',
];

const BUDGET_RANGES = [
  'Rp 15 – 35 Juta',
  'Rp 35 – 75 Juta',
  'Di atas Rp 75 Juta',
  'Retainer Bulanan',
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('semua');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact Brief Form State
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [briefMessage, setBriefMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<{
    name: string;
    type: string;
  } | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'semua') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return PROJECTS.findIndex((item) => item.id === selectedProjectId);
  }, [selectedProjectId]);

  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (selectedIndex < 0) return;
    const total = PROJECTS.length;
    const nextIndex =
      direction === 'next'
        ? (selectedIndex + 1) % total
        : (selectedIndex - 1 + total) % total;
    setSelectedProjectId(PROJECTS[nextIndex].id);
  };

  const scrollToContact = () => {
    const el = document.getElementById('kontak');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    const email = 'halo@nadhifwiratama.id';
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleBriefSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (!senderName.trim() || !senderEmail.trim() || !briefMessage.trim()) {
      setFormError('Mohon lengkapi nama, alamat email, dan ringkasan kebutuhan proyek Anda.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setFormError('Format alamat email belum valid. Contoh: nama@perusahaan.co.id');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedBrief({
        name: senderName.trim(),
        type: projectType,
      });
      setSenderName('');
      setSenderEmail('');
      setBriefMessage('');
    }, 350);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F8F6] text-[#111110]">
      <Navbar onOpenContact={scrollToContact} />

      <main>
        {/* SECTION 1: SPLIT-SCREEN HERO + FULL-WIDTH KPI STRIP */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Typographic Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
              <div className="space-y-5">
                <p className="text-xs sm:text-sm font-medium text-[#575753]">
                  Desainer Produk Digital &amp; Rekayasa Antarmuka · Jakarta Selatan
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-[#111110] [text-wrap:balance]">
                  Merancang produk digital yang presisi, tenang, dan berdampak.
                </h1>

                <p className="text-base sm:text-lg text-[#4A4A46] leading-relaxed max-w-[60ch]">
                  Saya membantu perusahaan teknologi, studio arsitektur, dan merek ritel membangun antarmuka web yang cepat, mudah dipahami, dan mendorong pertumbuhan bisnis yang terukur.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#karya"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>Lihat Karya Pilihan</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111110] bg-[#FFFFFF] border border-[#DFDFD8] hover:border-[#111110] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <FileText className="w-4 h-4 text-[#575753]" />
                  <span>Ringkasan CV</span>
                </button>
              </div>
            </div>

            {/* Right Column: Matching-Height Studio Visual */}
            <div className="lg:col-span-5">
              <figure className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#E5E5DF] bg-[#ECECE7]">
                <SafeImage
                  src={HERO_IMAGE}
                  alt="Meja kerja studio desain Nadhif Wiratama dengan pencahayaan pagi alami"
                  title="Studio Kerja · Kemang"
                  className="w-full h-full lg:h-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 pt-12 text-white">
                  <div className="text-xs font-medium text-white/95">
                    Studio Kerja · Kemang, Jakarta Selatan
                  </div>
                  <div className="text-xs text-white/75 mt-0.5">
                    Tersedia untuk kolaborasi proyek Kuartal I 2027
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Full-Width 4-Column KPI Strip Below Hero Split */}
          <div className="mt-12 pt-8 border-t border-[#E5E5DF] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {KPI_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-[#575753]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SUBTLE EDITORIAL MARQUEE DIVIDER */}
        <div
          aria-hidden="true"
          className="border-y border-[#E5E5DF] bg-[#FFFFFF] py-3.5 overflow-hidden select-none"
        >
          <div className="animate-marquee text-xs sm:text-sm font-medium text-[#575753] tracking-wide">
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Karya Pilihan</span>
                <span>·</span>
                <span>Desain Sistem</span>
                <span>·</span>
                <span>Rekayasa Frontend</span>
                <span>·</span>
                <span>Arsitektur Informasi</span>
                <span>·</span>
                <span>Aplikasi Web Berperforma Tinggi</span>
                <span>·</span>
                <span>Riset &amp; Validasi Produk</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: KARYA PILIHAN (BENTO GRID + INTERACTIVE FILTER) */}
        <section id="karya" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] [text-wrap:balance]">
                Karya Pilihan &amp; Studi Kasus
              </h2>
              <p className="text-sm sm:text-base text-[#575753] leading-relaxed">
                Pilihan proyek yang mencakup sistem analitik keuangan, arsip arsitektur, perangkat lunak audio, hingga etalase niaga digital. Klik kartu untuk membaca studi kasus lengkap.
              </p>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter kategori proyek"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECECE7] rounded-xl self-start md:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#111110] shadow-xs'
                        : 'text-[#575753] hover:text-[#111110]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Bento Grid */}
          <div
            className={`grid grid-cols-1 gap-6 ${
              filteredProjects.length === 1
                ? 'md:grid-cols-1 max-w-2xl'
                : filteredProjects.length === 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-3'
            }`}
          >
            {filteredProjects.map((project, index) => {
              const isRowOneHero = activeFilter === 'semua' && index === 0;
              const isRowOneCompanion = activeFilter === 'semua' && index === 1;

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between bg-[#FFFFFF] rounded-2xl border border-[#E5E5DF] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C9C9C1] ${
                    isRowOneHero ? 'md:col-span-2' : 'md:col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
                  >
                    <div
                      className={`w-full overflow-hidden bg-[#ECECE7] border-b border-[#E5E5DF] ${
                        isRowOneHero || isRowOneCompanion
                          ? 'h-60 sm:h-72 md:h-[340px]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <SafeImage
                        src={project.image}
                        alt={`${project.title} untuk ${project.client}`}
                        title={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                      <div className="space-y-2">
                        {/* Zero-Pill Unboxed Metadata */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#575753]">
                          <span className="font-medium text-[#1D4ED8]">
                            {project.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.sector}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111110] group-hover:text-[#1D4ED8] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#4A4A46] leading-relaxed line-clamp-2">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#F0F0EC] flex items-center justify-between gap-4 text-xs">
                        <span className="font-mono font-medium text-[#111110] tabular-nums">
                          {project.outcomes[0].label}: {project.outcomes[0].value}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#111110] group-hover:text-[#1D4ED8] whitespace-nowrap shrink-0">
                          <span>Studi Kasus</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: KEAHLIAN, PENGALAMAN & TESTIMONI KLIEN */}
        <section
          id="keahlian"
          className="border-t border-[#E5E5DF] bg-[#FFFFFF]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-20">
            {/* Capabilities 2-Column Editorial Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] [text-wrap:balance]">
                  Keahlian &amp; Disiplin Kerja
                </h2>
                <p className="text-sm sm:text-base text-[#575753] leading-relaxed">
                  Pendekatan terpadu dari riset awal hingga kode siap produksi, memastikan tidak ada jarak antara niat desain dan realitas implementasi.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.index}
                    className="pt-5 border-t border-[#E5E5DF] space-y-2.5"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#111110]">
                      <span className="font-mono text-sm text-[#1D4ED8] mr-2">
                        {cap.index}
                      </span>
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#4A4A46] leading-relaxed">
                      {cap.description}
                    </p>
                    <p className="text-xs text-[#575753] pt-1">
                      {cap.tools}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Adjacent Client Proof */}
            <div
              id="pengalaman"
              className="pt-16 border-t border-[#E5E5DF] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#111110]">
                    Riwayat Pengalaman
                  </h2>
                  <button
                    type="button"
                    onClick={() => setIsResumeOpen(true)}
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Buka CV Lengkap
                  </button>
                </div>

                <div className="divide-y divide-[#E5E5DF] border-y border-[#E5E5DF]">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.period}
                      className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                    >
                      <div className="sm:col-span-4 space-y-0.5">
                        <div className="font-mono text-xs font-medium text-[#111110] tabular-nums">
                          {exp.period}
                        </div>
                        <div className="text-xs text-[#575753]">{exp.location}</div>
                      </div>
                      <div className="sm:col-span-8 space-y-1.5">
                        <h3 className="font-display text-base font-bold text-[#111110]">
                          {exp.role} · {exp.company}
                        </h3>
                        <p className="text-sm text-[#4A4A46] leading-relaxed">
                          {exp.highlight}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client Testimonials Adjacent to Experience & Work */}
              <div className="lg:col-span-5 space-y-6">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#111110]">
                  Catatan Klien
                </h2>
                <div className="space-y-6">
                  {TESTIMONIALS.map((item) => (
                    <blockquote
                      key={item.name}
                      className="p-6 rounded-2xl bg-[#F8F8F6] border border-[#E5E5DF] space-y-4"
                    >
                      <p className="text-sm text-[#2A2A27] leading-relaxed">
                        “{item.quote}”
                      </p>
                      <footer className="pt-3 border-t border-[#E5E5DF] flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-semibold text-[#111110]">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#575753]">
                            {item.role} · {item.organization}
                          </div>
                        </div>
                        <span className="text-xs font-mono text-[#575753] shrink-0">
                          {item.projectRef}
                        </span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: KONTAK & BRIEF PROYEK */}
        <section
          id="kontak"
          className="border-t border-[#E5E5DF] bg-[#F8F8F6]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Left Column: Direct Channels */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] [text-wrap:balance]">
                    Mari bangun produk Anda berikutnya.
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A4A46] leading-relaxed">
                    Terbuka untuk kolaborasi desain sistem, pengembangan aplikasi web penuh, maupun konsultasi arsitektur antarmuka bersama tim produk Anda.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E5E5DF] flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-xs text-[#575753]">Surel Langsung</div>
                      <a
                        href="mailto:halo@nadhifwiratama.id"
                        className="font-mono text-sm font-medium text-[#111110] hover:text-[#1D4ED8] truncate block mt-0.5"
                      >
                        halo@nadhifwiratama.id
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#111110] bg-[#F8F8F6] hover:bg-[#ECECE7] border border-[#E5E5DF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-medium text-[#4A4A46]">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#111110] transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#111110] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://dribbble.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#111110] transition-colors"
                    >
                      <span>Dribbble</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Project Brief Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#FFFFFF] rounded-2xl border border-[#E5E5DF] p-6 sm:p-8">
                  {submittedBrief ? (
                    <div className="py-10 text-center space-y-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EFF6FF] text-[#1D4ED8] mx-auto">
                        <Mail className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#111110]">
                        Brief Proyek Diterima
                      </h3>
                      <p className="text-sm text-[#4A4A46] max-w-md mx-auto leading-relaxed">
                        Terima kasih, <span className="font-semibold text-[#111110]">{submittedBrief.name}</span>. Ringkasan kebutuhan untuk <span className="font-semibold text-[#111110]">{submittedBrief.type}</span> telah tercatat. Saya akan menanggapi dalam 1×24 jam hari kerja.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedBrief(null)}
                        className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#111110] border border-[#E5E5DF] hover:border-[#111110] rounded-lg transition-colors cursor-pointer"
                      >
                        Kirim Pesan Lain
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleBriefSubmit} noValidate className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label htmlFor="brief-name" className="block text-xs font-semibold text-[#111110]">
                            Nama Lengkap
                          </label>
                          <input
                            id="brief-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="Contoh: Bima Pratama"
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#DFDFD8] rounded-lg text-[#111110] placeholder:text-[#8A8A84] focus:outline-none focus:border-[#1D4ED8] focus:bg-[#FFFFFF] transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="brief-email" className="block text-xs font-semibold text-[#111110]">
                            Alamat Email
                          </label>
                          <input
                            id="brief-email"
                            type="email"
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            placeholder="nama@perusahaan.co.id"
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#DFDFD8] rounded-lg text-[#111110] placeholder:text-[#8A8A84] focus:outline-none focus:border-[#1D4ED8] focus:bg-[#FFFFFF] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="block text-xs font-semibold text-[#111110]">
                          Lingkup Pekerjaan
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {PROJECT_TYPES.map((type) => {
                            const selected = projectType === type;
                            return (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setProjectType(type)}
                                className={`px-3.5 py-2.5 text-left text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                                  selected
                                    ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                    : 'bg-[#F8F8F6] border-[#E5E5DF] text-[#40403C] hover:border-[#B5B5AC]'
                                }`}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="block text-xs font-semibold text-[#111110]">
                          Estimasi Anggaran
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {BUDGET_RANGES.map((range) => {
                            const selected = budgetRange === range;
                            return (
                              <button
                                key={range}
                                type="button"
                                onClick={() => setBudgetRange(range)}
                                className={`px-3 py-2 text-center text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                                  selected
                                    ? 'bg-[#111110] border-[#111110] text-white'
                                    : 'bg-[#F8F8F6] border-[#E5E5DF] text-[#40403C] hover:border-[#B5B5AC]'
                                }`}
                              >
                                {range}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="brief-message" className="block text-xs font-semibold text-[#111110]">
                          Ringkasan Proyek &amp; Target Waktu
                        </label>
                        <textarea
                          id="brief-message"
                          rows={4}
                          value={briefMessage}
                          onChange={(e) => setBriefMessage(e.target.value)}
                          placeholder="Ceritakan konteks produk, tantangan utama yang ingin diselesaikan, dan target peluncuran..."
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#DFDFD8] rounded-lg text-[#111110] placeholder:text-[#8A8A84] focus:outline-none focus:border-[#1D4ED8] focus:bg-[#FFFFFF] transition-colors resize-y"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <span className="text-xs text-[#575753]">
                          Waktu respons rata-rata: 1 hari kerja
                        </span>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                        >
                          <Send className="w-4 h-4" />
                          <span>{isSubmitting ? 'Mengirim...' : 'Kirim Brief Proyek'}</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#E5E5DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#575753]">
          <div>
            © 2026 Nadhif Wiratama. Dirancang dan dibangun di Jakarta.
          </div>
          <div className="flex items-center gap-6">
            <a href="#karya" className="hover:text-[#111110] transition-colors">
              Karya
            </a>
            <a href="#keahlian" className="hover:text-[#111110] transition-colors">
              Keahlian
            </a>
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="hover:text-[#111110] transition-colors cursor-pointer"
            >
              Ringkasan CV
            </button>
            <a href="#top" className="hover:text-[#111110] transition-colors">
              Kembali ke atas
            </a>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateProject}
        currentIndex={selectedIndex}
        totalCount={PROJECTS.length}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
