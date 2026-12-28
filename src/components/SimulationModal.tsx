import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { SecondaryProject } from '../types/portfolio';
import { FigureLightbox } from './FigureLightbox';

export interface SimulationModalProps {
  project: SecondaryProject | null;
  onClose: () => void;
}

export function SimulationModal({ project, onClose }: SimulationModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-journal-obsidian/80 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-4xl overflow-hidden rounded-sm border border-journal-rule bg-white shadow-2xl animate-editorial-in"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-journal-rule bg-journal-paper px-6 py-5">
          <div className="min-w-0">
            <p className="journal-kicker">{project.category}</p>
            <h3
              id={`modal-title-${project.id}`}
              className="mt-1.5 font-serif text-[1.5rem] font-medium leading-[1.24] text-ink-primary sm:text-[1.75rem]"
            >
              {project.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-journal-rule bg-white px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close simulation details"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-journal-rule bg-white px-2.5 py-1.5 text-[12px] font-medium text-ink-body transition-colors hover:border-plasma-300 hover:text-ink-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="max-h-[75vh] overflow-y-auto px-6 py-6">
          <div className="space-y-4">
            {project.paragraphs.map((p, idx) => (
              <p key={idx} className="text-[14.5px] leading-[1.72] text-ink-body">
                {p}
              </p>
            ))}
          </div>

          {project.links && project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-plasma-200 bg-plasma-50 px-3.5 py-2 text-[12.5px] font-semibold text-plasma-800 transition-colors hover:border-plasma-400 hover:bg-plasma-100"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          {project.figures.length > 0 && (
            <div
              className={`mt-6 grid gap-4 ${
                project.figures.length >= 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {project.figures.map((fig) => (
                <FigureLightbox
                  key={`${project.id}-${fig.figLabel}-${fig.src}`}
                  figure={fig}
                  compact={project.figures.length >= 2}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
