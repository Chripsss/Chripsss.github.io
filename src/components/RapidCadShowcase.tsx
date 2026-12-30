import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Trophy } from 'lucide-react';
import type { PartnerLogoItem, RapidCadShowcaseData } from '../types/portfolio';
import { FigureLightbox } from './FigureLightbox';

export interface RapidCadShowcaseProps {
  data: RapidCadShowcaseData;
}

function getPartnerInitials(partner: PartnerLogoItem): string {
  if (partner.monogram) return partner.monogram;
  return partner.name
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['to', 'for', 'the', 'of', '&'].includes(w.toLowerCase()))
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

function PartnerBadge({ partner }: { partner: PartnerLogoItem }) {
  const inner = (
    <div className="group flex h-full items-center gap-3 rounded-sm border border-journal-rule bg-white px-3 py-2.5 transition-colors hover:border-plasma-300">
      {partner.logoSrc ? (
        <div className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-white p-0.5">
          <img
            src={partner.logoSrc}
            alt={`${partner.name} logo`}
            loading="lazy"
            className="max-h-9 w-auto max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex h-10 min-w-[48px] shrink-0 items-center justify-center rounded-sm border border-plasma-200/80 bg-plasma-50 px-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-plasma-800">
          {getPartnerInitials(partner)}
        </div>
      )}
      <div className="min-w-0">
        <div className="truncate text-[12px] font-semibold leading-tight text-journal-ink group-hover:text-plasma-700 transition-colors">
          {partner.name}
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] leading-tight text-journal-muted">
          {partner.role}
        </div>
      </div>
    </div>
  );

  if (partner.url) {
    return (
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-plasma-700 rounded-sm"
      >
        {inner}
      </a>
    );
  }

  return <div className="min-w-0">{inner}</div>;
}

export function RapidCadShowcase({ data }: RapidCadShowcaseProps) {
  return (
    <article
      aria-labelledby="rapidcad-showcase-title"
      className="overflow-hidden rounded-sm border border-plasma-200/80 border-t-2 border-t-plasma-700 bg-white shadow-card"
    >
      {/* Row 1: Full-Width Dual-Visual Hero Banner (Finals Duel 2/3 + RapidCAD Emblem & Schedule 1/3) */}
      <div className="grid grid-cols-1 border-b border-journal-rule md:grid-cols-12">
        {/* Left: Primary Documentary Hero Photo */}
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-journal-obsidian md:col-span-8 md:aspect-auto md:h-[430px] lg:h-[480px]">
          <img
            src={data.heroImageSrc}
            alt={data.heroImageAlt}
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-journal-obsidian/70 via-journal-obsidian/15 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2 sm:left-4 sm:top-4">
            <span className="rounded-sm border border-white/40 bg-journal-obsidian/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
              Flagship Spotlight · National CAD Competition
            </span>
          </div>
          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
            <span className="inline-flex items-center rounded-sm border border-plasma-300/40 bg-plasma-900/85 px-2.5 py-1 font-mono text-[10.5px] font-medium text-plasma-100 backdrop-blur-sm">
              &ldquo;Precision &amp; Persistence&rdquo; · 8 Indonesian Universities
            </span>
          </div>
        </div>

        {/* Right: RapidCAD 2026 Logo Stage + Compact Dual-Phase Schedule */}
        <div className="flex flex-col justify-between border-t border-journal-rule bg-[#FAF9FC] p-5 sm:p-6 md:col-span-4 md:h-[430px] md:border-l md:border-t-0 lg:h-[480px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plasma-700">
              Official Event Emblem
            </span>
            <span className="font-mono text-[10px] text-journal-muted tabular-nums">
              2026 Edition
            </span>
          </div>

          <div className="my-4 flex flex-1 items-center justify-center rounded-sm border border-journal-rule/80 bg-white p-5 sm:p-6">
            <img
              src={data.logoImageSrc}
              alt={data.logoImageAlt}
              loading="eager"
              className="max-h-[190px] w-full object-contain"
            />
          </div>

          <div className="space-y-2 border-t border-journal-rule pt-3.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-plasma-700">
                Phase I · 24 Jan 2026
              </span>
              <span className="truncate text-right text-[11.5px] font-medium text-journal-ink">
                Siemens NX Workshop
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-plasma-700">
                Phase II · 6 Feb 2026
              </span>
              <span className="truncate text-right text-[11.5px] font-medium text-journal-ink">
                Speed Modeling Finals
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Editorial Framing, Primary CTA & 2×2 KPIs */}
      <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="journal-kicker">{data.kicker}</p>
          <h3
            id="rapidcad-showcase-title"
            className="mt-2 font-serif text-[1.55rem] font-medium leading-[1.18] tracking-[-0.015em] text-journal-ink sm:text-[1.78rem]"
          >
            {data.title}
          </h3>
          <p className="mt-3 max-w-[62ch] text-[13.5px] leading-[1.64] text-journal-body sm:text-[14px]">
            {data.subtitle}
          </p>

          <div className="mt-5">
            <Link
              to={`/${data.routeSlug}`}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-plasma-700 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-plasma-800 sm:w-auto"
            >
              <span>{data.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* 2×2 Verified KPI Metrics */}
        <dl className="grid grid-cols-2 gap-3 lg:col-span-5">
          {data.metrics.slice(0, 4).map((metric) => (
            <div
              key={metric.label}
              className="min-w-0 rounded-sm border border-journal-rule/80 bg-journal-paper/70 px-3 py-2.5"
            >
              <dt className="truncate font-mono text-[10px] uppercase tracking-[0.06em] text-journal-muted">
                {metric.label}
              </dt>
              <dd className="mt-0.5 tabular-nums font-mono text-[15px] font-semibold leading-tight text-journal-ink sm:text-[16px]">
                {metric.value}
              </dd>
              {metric.sublabel && (
                <p className="mt-0.5 truncate text-[10.5px] text-journal-muted">
                  {metric.sublabel}
                </p>
              )}
            </div>
          ))}
        </dl>
      </div>

      {/* Row 3: Organizers & Industry Partners Bar */}
      {data.partners.length > 0 && (
        <div className="border-y border-journal-rule bg-journal-paper/75 px-5 py-4 sm:px-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-journal-muted">
              Organizers &amp; Industry Partners
            </span>
            <span className="font-mono text-[10px] text-journal-muted">
              Jakarta, Indonesia · National Competency Platform
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {data.partners.map((partner) => (
              <PartnerBadge key={partner.name} partner={partner} />
            ))}
          </div>
        </div>
      )}

      {/* Row 4: Explicit Two-Column Phase Breakdown (Phase I Workshop vs. Phase II Tournament) */}
      <div className="grid grid-cols-1 divide-y divide-journal-rule md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Left: Phase I — Professional Siemens NX Workshop */}
        <div className="flex min-w-0 flex-col p-5 sm:p-6">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-plasma-200 bg-plasma-50 text-plasma-700">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-plasma-700">
                Phase I · Technical Training
              </span>
              <h4 className="mt-0.5 font-serif text-[1.22rem] font-medium leading-snug text-journal-ink">
                {data.phase1Title}
              </h4>
              <p className="mt-0.5 text-[12.5px] text-journal-muted">{data.phase1Subtitle}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-[13px] leading-[1.58] text-journal-body">
            {data.phase1Points.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-plasma-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5">
            <FigureLightbox
              compact
              figure={{
                src: data.workshopImageSrc,
                alt: data.workshopImageAlt,
                figLabel: 'Phase I',
                caption:
                  'Offline Siemens NX workshop at Sampoerna University computer lab (24 Jan 2026, 4.5 hours).',
              }}
            />
          </div>
        </div>

        {/* Right: Phase II — National Speed Modeling Tournament */}
        <div className="flex min-w-0 flex-col p-5 sm:p-6">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-plasma-200 bg-plasma-50 text-plasma-700">
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-plasma-700">
                Phase II · National Finals
              </span>
              <h4 className="mt-0.5 font-serif text-[1.22rem] font-medium leading-snug text-journal-ink">
                {data.phase2Title}
              </h4>
              <p className="mt-0.5 text-[12.5px] text-journal-muted">{data.phase2Subtitle}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-[13px] leading-[1.58] text-journal-body">
            {data.phase2Points.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-plasma-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5">
            <FigureLightbox
              compact
              figure={{
                src: data.winnersImageSrc,
                alt: data.winnersImageAlt,
                figLabel: 'Phase II',
                caption:
                  'RapidCAD 2026 National Winners Podium with Chapter President Christian A. Keintjem and UKM Advisor Dr. Kushendarsyah Saptaji (6 Feb 2026).',
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
