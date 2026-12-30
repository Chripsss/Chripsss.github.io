import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Globe, Play } from 'lucide-react';
import type { PartnerLogoItem, ThermotalkersShowcaseData } from '../types/portfolio';
import { FigureLightbox } from './FigureLightbox';

export interface ThermotalkersShowcaseProps {
  data: ThermotalkersShowcaseData;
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

export function ThermotalkersShowcase({ data }: ThermotalkersShowcaseProps) {
  return (
    <article
      aria-labelledby="thermotalkers-showcase-title"
      className="overflow-hidden rounded-sm border border-plasma-200/80 border-t-2 border-t-plasma-700 bg-white shadow-card"
    >
      {/* Row 1: Full-Width Dual-Visual Hero Banner (People 2/3 + Components Diagram 1/3, Equal Height) */}
      <div className="grid grid-cols-1 border-b border-journal-rule md:grid-cols-12">
        {/* Left: Primary Documentary Hero Image (people take up more space) */}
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
              Flagship Spotlight · Assistive Hardware
            </span>
          </div>
          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
            <span className="inline-flex items-center rounded-sm border border-plasma-300/40 bg-plasma-900/85 px-2.5 py-1 font-mono text-[10.5px] font-medium text-plasma-100 backdrop-blur-sm">
              YSEALI Seeds for the Future · $5,000 USD
            </span>
          </div>
        </div>

        {/* Right: Hardware Components Diagram (matching full hero height) */}
        <div className="relative flex items-center justify-center border-t border-journal-rule bg-[#F8F7F3] p-3 sm:p-4 md:col-span-4 md:h-[430px] md:border-l md:border-t-0 lg:h-[480px]">
          <img
            src={data.componentsImageSrc}
            alt={data.componentsImageAlt}
            loading="eager"
            className="h-full max-h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Row 2: Editorial Framing, Primary CTA & 2×2 KPIs */}
      <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="journal-kicker">{data.kicker}</p>
          <h3
            id="thermotalkers-showcase-title"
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

        {/* 2x2 Verified KPI Metrics */}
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

      {/* Sponsors & Collaborating Parties Bar */}
      {data.sponsors.length > 0 && (
        <div className="border-y border-journal-rule bg-journal-paper/75 px-5 py-4 sm:px-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-journal-muted">
              Sponsors &amp; Collaborating Parties
            </span>
            <span className="font-mono text-[10px] text-journal-muted">
              Indonesia · Malaysia · Regional Coalition
            </span>
          </div>
          <div
            className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${
              data.sponsors.length === 5
                ? 'lg:grid-cols-3 xl:grid-cols-5'
                : data.sponsors.length === 4
                  ? 'lg:grid-cols-4'
                  : 'lg:grid-cols-3'
            }`}
          >
            {data.sponsors.map((partner) => (
              <PartnerBadge key={partner.name} partner={partner} />
            ))}
          </div>
        </div>
      )}

      {/* Explicit Two-Column Distinction: The Device vs. The Initiative */}
      <div className="grid grid-cols-1 divide-y divide-journal-rule md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Left: The Device — Open-Hardware Engineering */}
        <div className="flex min-w-0 flex-col p-5 sm:p-6">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-plasma-200 bg-plasma-50 text-plasma-700">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-plasma-700">
                Part I · Open-Hardware Engineering
              </span>
              <h4 className="mt-0.5 font-serif text-[1.22rem] font-medium leading-snug text-journal-ink">
                {data.deviceTitle}
              </h4>
              <p className="mt-0.5 text-[12.5px] text-journal-muted">{data.deviceSubtitle}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-[13px] leading-[1.58] text-journal-body">
            {data.devicePoints.map((point) => (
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
                src: data.wiringImageSrc,
                alt: data.wiringImageAlt,
                figLabel: 'Schematic',
                caption:
                  'Cirkit Designer wiring schematic: Arduino Nano V3.0, NTC 10 kΩ thermistor, SJ1-355 audio jack, SPDT toggle switch & 9V battery.',
              }}
            />
          </div>
        </div>

        {/* Right: The Initiative — Multinational Inclusive STEM Outreach */}
        <div className="flex min-w-0 flex-col p-5 sm:p-6">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-plasma-200 bg-plasma-50 text-plasma-700">
              <Globe className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-plasma-700">
                Part II · Inclusive STEM Outreach
              </span>
              <h4 className="mt-0.5 font-serif text-[1.22rem] font-medium leading-snug text-journal-ink">
                {data.projectTitle}
              </h4>
              <p className="mt-0.5 text-[12.5px] text-journal-muted">{data.projectSubtitle}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-[13px] leading-[1.58] text-journal-body">
            {data.projectPoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-plasma-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Balanced Visual Stack: Demo Loop + Workshop Certificate Strip */}
          <div className="mt-5 flex flex-1 flex-col gap-3">
            <div className="flex flex-1 flex-col sm:flex-row items-stretch overflow-hidden rounded-sm border border-journal-rule bg-journal-obsidian">
              <div className="relative flex w-full shrink-0 items-center justify-center bg-journal-obsidian sm:w-[190px] aspect-[9/12] sm:aspect-auto">
                <video
                  src={data.demoVideoSrc}
                  poster={data.demoPosterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Thermotalkers talking thermometer hardware demonstration"
                  className="h-full w-full object-cover"
                />
                <span className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1 rounded-sm border border-white/25 bg-journal-obsidian/80 px-1.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-white backdrop-blur-sm">
                  <Play className="h-2.5 w-2.5 fill-current text-plasma-300" aria-hidden="true" />
                  Demo
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between bg-journal-paper/95 p-4 sm:p-5 text-left border-t sm:border-l sm:border-t-0 border-journal-rule">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-plasma-700">
                    Field Demonstration Loop
                  </span>
                  <p className="mt-1.5 font-serif text-[1.08rem] font-medium leading-snug text-journal-ink">
                    Offline Indonesian Speech Readout in Action
                  </p>
                  <p className="mt-2 text-[12.5px] leading-[1.6] text-journal-body">
                    Compact clip showing real-time thermistor temperature readout via Talkie LPC
                    synthesis through standard 3.5 mm headphones — zero internet required.
                  </p>
                </div>
                <Link
                  to={`/${data.routeSlug}`}
                  className="mt-3 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold text-plasma-700 hover:text-plasma-800 group"
                >
                  <span>Watch with Audio &amp; Full Dossier</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-3.5 overflow-hidden rounded-sm border border-journal-rule bg-journal-paper/75 p-2.5">
              <img
                src="./media/thermotalkers-yseali-cert.webp"
                alt="YSEALI Seeds for the Future 2025 Completion Certificate"
                loading="lazy"
                className="h-16 w-24 shrink-0 rounded-sm border border-journal-rule object-cover bg-white"
              />
              <div className="min-w-0">
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-plasma-700">
                  SLB-A Pembina Jakarta · 3 Oct 2025
                </span>
                <p className="mt-0.5 text-[12px] font-medium leading-snug text-journal-ink">
                  YSEALI Seeds for the Future 2025 Completion Certificate
                </p>
                <p className="mt-0.5 text-[11px] text-journal-muted leading-snug">
                  Signed by U.S. Mission to ASEAN &amp; Biji-biji Initiative · Exothermic KOH &amp; Endothermic HNO₃ Labs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
