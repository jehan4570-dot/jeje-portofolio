import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  currentIndex: number;
  totalCount: number;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
  currentIndex,
  totalCount,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/75 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] text-[#111110] rounded-2xl border border-[#E5E5DF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E5DF]">
          <div className="flex items-center gap-2 text-xs text-[#575753] font-mono tabular-nums truncate">
            <span>{String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans truncate">{project.client}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Proyek sebelumnya"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E5DF] text-[#111110] hover:bg-[#F3F3EF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Proyek berikutnya"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E5DF] text-[#111110] hover:bg-[#F3F3EF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail studi kasus"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#111110] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Media Showcase */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="overflow-hidden rounded-xl border border-[#E5E5DF] bg-[#ECECE7] aspect-[16/9]">
            <SafeImage
              src={project.image}
              alt={`${project.title} — ${project.client}`}
              title={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title & Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#575753]">
              <span className="font-medium text-[#1D4ED8]">{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.sector}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.duration}</span>
            </div>

            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] [text-wrap:balance]"
            >
              {project.title}
            </h2>

            <p className="text-base text-[#40403C] leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </div>

          {/* Measurable Outcomes Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-[#E5E5DF]">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label} className="space-y-1">
                <div className="font-display text-2xl font-bold tracking-tight text-[#111110] tabular-nums">
                  {outcome.value}
                </div>
                <div className="text-xs text-[#575753]">{outcome.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-semibold text-[#111110]">
                Tantangan Utama
              </h3>
              <p className="text-sm text-[#4A4A46] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-semibold text-[#111110]">
                Pendekatan &amp; Solusi
              </h3>
              <p className="text-sm text-[#4A4A46] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables & Tech Stack (Zero-Pill unboxed format) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E5E5DF]">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#111110]">
                Peran &amp; Luaran Utama
              </h3>
              <p className="text-xs text-[#575753] mb-2">Peran: {project.role}</p>
              <ul className="space-y-1.5 text-sm text-[#40403C]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#1D4ED8] font-mono text-xs mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#111110]">
                Teknologi yang Digunakan
              </h3>
              <p className="text-sm text-[#40403C] leading-relaxed font-mono">
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
