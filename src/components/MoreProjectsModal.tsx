import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import type { InteractiveWidgetId, SecondaryProject } from '../types/portfolio';
import { FigureLightbox } from './FigureLightbox';

export interface MoreProjectsModalProps {
  projects: SecondaryProject[];
  renderWidget?: (id: InteractiveWidgetId) => ReactNode;
}

function isVideoThumbnail(project: SecondaryProject): boolean {
  if (project.thumbnailType === 'video') return true;
  if (project.thumbnailType === 'image') return false;
  return /\.mp4(\?.*)?$/i.test(project.thumbnailSrc);
}

export function MoreProjectsModal({ projects, renderWidget }: MoreProjectsModalProps) {
  const [active, setActive] = useState<SecondaryProject | null>(null);

  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active]);

  return (
    <section
      id="section-more-projects"
      aria-labelledby="more-projects-heading"
      className="bg-white border-t border-journal-rule scroll-mt-16"
    >
      <div className="max-w-editorial mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-journal-rule">
          <div>
            <p className="journal-kicker mb-2">Additional Archive</p>
            <h2
              id="more-projects-heading"
              className="font-serif text-[2rem] sm:text-[2.35rem] font-medium leading-[1.15] tracking-[-0.015em] text-journal-ink"
            >
              More Simulations, Hardware &amp; Outreach
            </h2>
          </div>
          <p className="text-[13.5px] text-journal-muted max-w-[40ch] leading-relaxed">
            Condensed-phase MD trajectories, numerical modeling, mechanical CAD sandboxes, and regional STEM instruction.
          </p>
        </div>

        {/* 3-Column Tier-2 Card Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const video = isVideoThumbnail(project);
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActive(project)}
                className="journal-card group text-left flex flex-col overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-plasma-700"
              >
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-journal-rule bg-white"
                >
                  {video ? (
                    <video
                      src={project.thumbnailSrc}
                      poster={project.thumbnailPoster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <img
                      src={project.thumbnailSrc}
                      alt={project.thumbnailAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  )}
                  {project.widget && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-sm bg-journal-obsidian/85 border border-white/15 font-mono text-[10px] uppercase tracking-[0.08em] text-plasma-200 backdrop-blur-sm">
                      Interactive 3D
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-plasma-700">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-serif text-[1.22rem] font-medium leading-[1.28] text-journal-ink group-hover:text-plasma-800 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-journal-body line-clamp-3">
                    {project.summary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-journal-rule/80 flex items-center justify-between gap-2 mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-sm bg-journal-paper border border-journal-rule font-mono text-[10px] text-journal-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-plasma-700 whitespace-nowrap">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal Inspector */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${active.id}`}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-journal-obsidian/80 backdrop-blur-sm p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-white rounded-sm shadow-2xl border border-journal-rule overflow-hidden flex flex-col animate-editorial-in"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-journal-rule bg-journal-paper flex items-start justify-between gap-4">
              <div>
                <p className="journal-kicker mb-1">{active.category}</p>
                <h3
                  id={`modal-title-${active.id}`}
                  className="font-serif text-[1.5rem] sm:text-[1.75rem] font-medium leading-[1.2] text-journal-ink"
                >
                  {active.title}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-sm bg-white border border-journal-rule font-mono text-[10.5px] text-journal-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close project details"
                className="shrink-0 p-2 rounded-sm border border-journal-rule bg-white text-journal-body hover:text-journal-ink hover:border-plasma-300 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 min-h-0 overflow-y-auto px-6 py-6 space-y-6">
              {active.widget && renderWidget && (
                <div className="w-full">{renderWidget(active.widget)}</div>
              )}

              <div className="space-y-3.5 max-w-[70ch]">
                {active.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[14.5px] leading-[1.72] text-journal-body">
                    {p}
                  </p>
                ))}
              </div>

              {active.figures.length > 0 && (
                <div
                  className={`grid gap-5 ${
                    active.figures.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {active.figures.map((fig) => (
                    <FigureLightbox
                      key={`${fig.figLabel}-${fig.src}`}
                      figure={fig}
                      compact={active.figures.length > 1}
                    />
                  ))}
                </div>
              )}

              {active.links && active.links.length > 0 && (
                <div className="pt-4 border-t border-journal-rule flex flex-wrap gap-3">
                  {active.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-plasma-200 bg-plasma-50 hover:bg-plasma-100 text-plasma-800 text-[13px] font-medium transition-colors"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
