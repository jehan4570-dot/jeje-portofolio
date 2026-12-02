import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CAPABILITIES, EXPERIENCES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/75 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] text-[#111110] rounded-2xl border border-[#E5E5DF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E5DF]">
          <span className="text-xs font-medium text-[#575753]">
            Ringkasan Riwayat Hidup · CV
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup ringkasan CV"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E5DF] text-[#111110] hover:bg-[#F3F3EF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div id="cv-printable-area" className="p-6 sm:p-10 space-y-8">
          <div className="pb-6 border-b border-[#E5E5DF] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 id="resume-modal-title" className="font-display text-2xl font-bold tracking-tight">
                Nadhif Wiratama
              </h2>
              <p className="text-sm text-[#575753] mt-1">
                Desainer Produk Digital &amp; Principal Frontend Engineer
              </p>
            </div>
            <div className="text-xs text-[#575753] space-y-0.5 sm:text-right font-mono">
              <div>Jakarta Selatan, Indonesia</div>
              <div>halo@nadhifwiratama.id</div>
              <div>linkedin.com/in/nadhifwiratama</div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-sm font-semibold text-[#111110]">Ringkasan</h3>
            <p className="text-sm text-[#40403C] leading-relaxed">
              Praktisi produk digital dengan lebih dari tujuh tahun pengalaman menjembatani desain sistem visual dan rekayasa antarmuka web modern. Berfokus pada kecepatan muat, kejelasan hierarki informasi, dan dampak konversi bisnis yang terukur.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#111110]">
              Pengalaman Kerja
            </h3>
            <div className="divide-y divide-[#E5E5DF]">
              {EXPERIENCES.map((exp) => (
                <div key={exp.period} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-medium text-sm text-[#111110]">
                      {exp.role} — {exp.company}
                    </div>
                    <div className="font-mono text-xs text-[#575753] tabular-nums">
                      {exp.period} · {exp.location}
                    </div>
                  </div>
                  <p className="text-sm text-[#4A4A46] leading-relaxed">{exp.highlight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E5E5DF]">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#111110]">
                Kompetensi Inti
              </h3>
              <ul className="space-y-1.5 text-sm text-[#40403C]">
                {CAPABILITIES.map((cap) => (
                  <li key={cap.index}>
                    <span className="font-mono text-xs text-[#1D4ED8] mr-2">{cap.index}</span>
                    {cap.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#111110]">
                Pendidikan
              </h3>
              <div className="text-sm text-[#111110] font-medium">
                S1 Teknik Informatika
              </div>
              <div className="text-xs text-[#575753]">
                Institut Teknologi Bandung · 2015 – 2019 · Cum Laude
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
