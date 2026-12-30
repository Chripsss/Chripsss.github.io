import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { CommitteePositionItem } from '../types/portfolio';

export interface CommitteeSectionProps {
  positions: CommitteePositionItem[];
}

export function CommitteeSection({ positions }: CommitteeSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  const togglePosition = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="section-leadership"
      aria-labelledby="leadership-heading"
      className="bg-journal-paper border-t border-journal-rule scroll-mt-16"
    >
      <div className="max-w-editorial mx-auto px-6 lg:px-8 py-16 lg:py-20">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-journal-rule">
          <div>
            <p className="journal-kicker mb-2">06 · Organizational &amp; Event Leadership</p>
            <h2
              id="leadership-heading"
              className="font-serif text-[2rem] sm:text-[2.35rem] font-medium leading-[1.15] tracking-[-0.015em] text-journal-ink"
            >
              Committee Positions &amp; Leadership
            </h2>
          </div>
          <p className="text-[13.5px] text-journal-muted max-w-[40ch] leading-relaxed">
            Executive board leadership, national engineering competition committees, and multinational student project teams.
          </p>
        </div>

        {/* Compact Expandable List (Matching Honors, Grants & Distinctions) */}
        <div className="divide-y divide-journal-rule border-b border-journal-rule">
          {positions.map((pos) => {
            const isExpanded = expandedIds.has(pos.id);
            const panelId = `committee-details-${pos.id}`;

            return (
              <div
                key={pos.id}
                className="py-4 grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] gap-1.5 md:gap-6 items-baseline"
              >
                <span className="font-mono text-[11.5px] font-medium text-plasma-700 tabular-nums">
                  {pos.period}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                      <span className="font-medium text-[14.5px] text-journal-ink">
                        {pos.role}
                      </span>
                      <span className="text-[13px] text-journal-muted">
                        {pos.organization}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePosition(pos.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-plasma-700 hover:text-plasma-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-plasma-700 rounded-sm"
                    >
                      <span>{isExpanded ? 'Hide details' : 'Read more'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <div
                      id={panelId}
                      className="mt-3 rounded-sm border border-journal-rule bg-white px-4 py-3.5 text-[13px] leading-[1.62] text-journal-body max-w-[78ch] animate-editorial-in"
                    >
                      <p>{pos.summary}</p>

                      {pos.highlights.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5">
                          {pos.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <span
                                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-plasma-600"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {pos.routeSlug && (
                        <div className="mt-3 pt-2.5 border-t border-journal-rule/80">
                          <Link
                            to={`/${pos.routeSlug}`}
                            className="group inline-flex items-center gap-1.5 font-sans text-[12.5px] font-semibold text-plasma-700 hover:text-plasma-800 transition-colors"
                          >
                            <span>{pos.ctaLabel ?? 'View Details'}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
