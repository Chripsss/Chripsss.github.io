import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';
import type { RapidCadShowcaseData } from '../types/portfolio';

export interface RapidCadShowcaseProps {
  data: RapidCadShowcaseData;
}

export function RapidCadShowcase({ data }: RapidCadShowcaseProps) {
  return (
    <article
      aria-labelledby="rapidcad-showcase-title"
      className="overflow-hidden rounded-sm border border-journal-rule bg-white shadow-card grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Left: Single Clean Hero Photo (no caption or overlays) */}
      <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[300px] lg:col-span-5 bg-journal-obsidian overflow-hidden border-b lg:border-b-0 lg:border-r border-journal-rule">
        <img
          src={data.heroImageSrc}
          alt={data.heroImageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Right: Concise Event Summary & Participant Output Metrics */}
      <div className="p-6 sm:p-7 flex flex-col justify-between lg:col-span-7">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-plasma-700">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            {data.kicker}
          </span>

          <h3
            id="rapidcad-showcase-title"
            className="mt-2 font-serif text-[1.45rem] font-medium leading-[1.24] text-ink-primary"
          >
            {data.title}
          </h3>

          <p className="mt-1 font-mono text-[11px] text-ink-muted">
            {data.period}
          </p>

          <p className="mt-3 text-[14px] leading-[1.68] text-ink-body max-w-[60ch]">
            {data.summary}
          </p>

          {/* 3-Column Output Metrics (Participants & Universities only) */}
          <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-journal-rule pt-4">
            {data.metrics.slice(0, 3).map((m) => (
              <div key={m.label}>
                <dd className="tabular-nums font-mono text-[15px] font-semibold leading-tight text-ink-primary">
                  {m.value}
                </dd>
                <dt className="mt-1 text-[11px] font-medium leading-snug text-ink-body">
                  {m.label}
                </dt>
                {m.sublabel && (
                  <p className="mt-0.5 text-[10px] text-ink-muted">{m.sublabel}</p>
                )}
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-5 pt-4 border-t border-journal-rule/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {data.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-journal-rule bg-journal-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            to={`/${data.routeSlug}`}
            className="group inline-flex shrink-0 items-center gap-1.5 font-sans text-[12.5px] font-semibold text-plasma-700 transition-colors hover:text-plasma-800"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
