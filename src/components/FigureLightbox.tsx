import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { FigureItem } from '../types/portfolio';

export interface FigureLightboxProps {
  figure: FigureItem;
  className?: string;
  compact?: boolean;
}

function isVideoMedia(figure: FigureItem): boolean {
  if (figure.mediaType === 'video') return true;
  if (figure.mediaType === 'image') return false;
  return /\.mp4(\?.*)?$/i.test(figure.src);
}

export function FigureLightbox({ figure, className = '', compact = false }: FigureLightboxProps) {
  const [open, setOpen] = useState(false);
  const video = isVideoMedia(figure);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <figure
        className={`border border-journal-rule rounded-sm bg-white overflow-hidden transition-colors hover:border-plasma-200 ${className}`}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Inspect ${figure.figLabel}: ${figure.alt}`}
          className="group relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-plasma-700"
        >
          <div
            className={`w-full overflow-hidden flex items-center justify-center bg-white ${figure.aspect ?? (compact ? 'aspect-[16/10]' : 'min-h-[220px] max-h-[520px]')}`}
          >
            {video ? (
              <video
                src={figure.src}
                poster={figure.poster}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-contain max-h-[520px]"
              />
            ) : (
              <img
                src={figure.src}
                alt={figure.alt}
                loading="lazy"
                className="w-full h-full object-contain max-h-[520px] p-1.5 sm:p-2 transition-transform duration-300 group-hover:scale-[1.012]"
              />
            )}
          </div>

          <span
            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-journal-obsidian/80 text-white/95 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity font-mono text-[10px] tracking-[0.06em] uppercase backdrop-blur-sm border border-white/15"
            aria-hidden="true"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Expand</span>
          </span>
        </button>

        <figcaption className="border-t border-journal-rule bg-journal-paper/75 px-4 py-3 text-[12.5px] leading-[1.6] text-journal-body">
          <strong className="font-mono text-[11px] font-semibold text-journal-ink tracking-tight">
            {figure.figLabel}
          </strong>
          <span className="mx-1.5 text-journal-muted/70" aria-hidden="true">
            |
          </span>
          <span>{figure.caption}</span>
          {figure.credit && (
            <span className="block mt-1 font-mono text-[10.5px] text-journal-muted">
              {figure.credit}
            </span>
          )}
        </figcaption>
      </figure>

      {/* Full-Screen Accessible Lightbox */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${figure.figLabel} enlarged view`}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-journal-obsidian/90 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] bg-white rounded-sm overflow-hidden shadow-2xl border border-white/15 flex flex-col animate-editorial-in"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-journal-rule bg-journal-paper">
              <span className="font-mono text-[11.5px] font-semibold text-journal-ink tracking-tight">
                {figure.figLabel}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close enlarged figure"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium text-journal-body hover:text-journal-ink border border-journal-rule hover:border-plasma-300 bg-white rounded-sm transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div
              className="flex-1 min-h-0 overflow-auto flex items-center justify-center p-3 sm:p-5 bg-white"
            >
              {video ? (
                <video
                  src={figure.src}
                  poster={figure.poster}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="max-w-full max-h-[70vh] object-contain"
                />
              ) : (
                <img
                  src={figure.src}
                  alt={figure.alt}
                  className="max-w-full max-h-[72vh] object-contain"
                />
              )}
            </div>

            <div className="border-t border-journal-rule bg-journal-paper px-5 py-3.5 text-[13px] leading-[1.6] text-journal-body">
              <strong className="font-mono text-[11.5px] font-semibold text-journal-ink mr-1.5">
                {figure.figLabel} |
              </strong>
              <span>{figure.caption}</span>
              {figure.credit && (
                <span className="ml-2 font-mono text-[11px] text-journal-muted">
                  ({figure.credit})
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
