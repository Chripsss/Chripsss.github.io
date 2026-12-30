import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import type { CommitteePositionItem } from '../types/portfolio';

export interface CommitteeSectionProps {
  positions: CommitteePositionItem[];
}

export function CommitteeSection({ positions }: CommitteeSectionProps) {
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

        {/* 2×2 Editorial Grid */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
          {positions.map((pos) => (
            <article
              key={pos.id}
              className="rounded-sm border border-journal-rule bg-white p-6 shadow-card flex flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-plasma-200 bg-plasma-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-plasma-800">
                  <Users className="h-3 w-3" aria-hidden="true" />
                  {pos.scopeTag}
                </span>
                <span className="font-mono text-[11px] text-journal-muted tabular-nums">
                  {pos.period}
                </span>
              </div>

              <h3 className="font-serif text-[1.28rem] font-medium leading-[1.26] text-journal-ink">
                {pos.role}
              </h3>

              <p className="mt-1 text-[13.5px] font-medium text-plasma-800/90">
                {pos.organization}
              </p>

              <p className="mt-3 text-[13.5px] leading-[1.64] text-journal-body">
                {pos.summary}
              </p>

              {pos.highlights.length > 0 && (
                <ul className="mt-3.5 space-y-1.5 text-[13px] leading-[1.58] text-journal-body">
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
                <div className="mt-auto pt-4 border-t border-journal-rule/80 flex justify-end">
                  <Link
                    to={`/${pos.routeSlug}`}
                    className="mt-3 group inline-flex items-center gap-1.5 font-sans text-[12.5px] font-semibold text-plasma-700 hover:text-plasma-800 transition-colors"
                  >
                    <span>{pos.ctaLabel ?? 'View Details'}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
