import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, ExternalLink } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { FigureLightbox } from '../components/FigureLightbox';
import {
  AnataseCrystalViewer,
  CadModelViewer,
  CntAtomisticViewer,
  CntStressStrainChart,
  FccCopperChart,
  HotPressAbstractViewer,
  MagnetronSputterViewer,
  RhacEisChart,
  ThermotalkersAssemblyViewer,
  TtoTransportChart,
} from '../components/interactive';
import { FLAGSHIP_PROJECTS, PROFILE_INFO } from '../data/portfolioData';
import type { InteractiveWidgetId, ProjectCategory, ProjectSection } from '../types/portfolio';

function getCategoryAnchor(category: ProjectCategory): string {
  switch (category) {
    case 'Research':
      return 'section-research';
    case 'Simulations':
      return 'section-simulations';
    case 'Coding & Embedded':
      return 'section-coding';
    case 'CAD Projects':
      return 'section-cad';
    default:
      return 'section-research';
  }
}

const SCIENTIFIC_TOKEN_RE = /(Ta_Ti•|V_O••|O_i″|O_O×|R_ct|R_s|R_0)/g;

function formatScientificText(text: string): React.ReactNode {
  const parts = text.split(SCIENTIFIC_TOKEN_RE);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    switch (part) {
      case 'Ta_Ti•':
        return (
          <span key={idx}>
            Ta<sub>Ti</sub><sup>•</sup>
          </span>
        );
      case 'V_O••':
        return (
          <span key={idx}>
            V<sub>O</sub><sup>••</sup>
          </span>
        );
      case 'O_i″':
        return (
          <span key={idx}>
            O<sub>i</sub><sup>″</sup>
          </span>
        );
      case 'O_O×':
        return (
          <span key={idx}>
            O<sub>O</sub><sup>×</sup>
          </span>
        );
      case 'R_ct':
        return (
          <span key={idx}>
            R<sub>ct</sub>
          </span>
        );
      case 'R_s':
        return (
          <span key={idx}>
            R<sub>s</sub>
          </span>
        );
      case 'R_0':
        return (
          <span key={idx}>
            R<sub>0</sub>
          </span>
        );
      default:
        return part;
    }
  });
}

function renderWidget(widgetId: InteractiveWidgetId): React.ReactNode {
  switch (widgetId) {
    case 'tto-transport':
      return <TtoTransportChart />;
    case 'anatase-crystal':
      return <AnataseCrystalViewer />;
    case 'magnetron-sputterer':
      return <MagnetronSputterViewer />;
    case 'hot-press-abstract':
      return <HotPressAbstractViewer />;
    case 'thermotalkers-assembly':
      return <ThermotalkersAssemblyViewer />;
    case 'rhac-eis':
      return <RhacEisChart />;
    case 'cnt-stress-strain':
      return <CntStressStrainChart />;
    case 'cnt-atomistic':
      return <CntAtomisticViewer />;
    case 'fcc-copper-mechanics':
      return <FccCopperChart />;
    case 'cad-sandbox':
      return <CadModelViewer />;
    default:
      return null;
  }
}

function ArticleSection({ section }: { section: ProjectSection }) {
  const figCount = section.figures?.length ?? 0;

  return (
    <section
      id={section.id}
      className="scroll-mt-24 border-b border-journal-rule/80 py-9 first:pt-2 last:border-b-0"
    >
      <h2 className="font-serif text-[1.6rem] font-medium leading-[1.24] tracking-[-0.01em] text-ink-primary sm:text-[1.75rem]">
        {section.title}
      </h2>

      {section.paragraphs.map((text, idx) => (
        <p
          key={idx}
          className="mt-4 text-[15.5px] leading-[1.78] text-ink-body"
        >
          {formatScientificText(text)}
        </p>
      ))}

      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-5 space-y-2.5 pl-1">
          {section.bullets.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] leading-[1.7] text-ink-body"
            >
              <span
                className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-plasma-700"
                aria-hidden="true"
              />
              <span>{formatScientificText(item)}</span>
            </li>
          ))}
        </ul>
      )}

      {section.callout && (
        <div className="mt-6 rounded-sm border border-plasma-200 border-l-[3px] border-l-plasma-700 bg-plasma-50/80 px-5 py-4">
          <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-plasma-800">
            {section.callout.label}
          </div>
          <p className="mt-1.5 text-[14.5px] leading-[1.68] text-ink-primary/90">
            {formatScientificText(section.callout.text)}
          </p>
        </div>
      )}

      {section.table && (
        <div className="mt-7 overflow-hidden rounded-sm border border-journal-rule bg-white">
          {section.table.title && (
            <div className="border-b border-journal-rule bg-journal-paper px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-primary">
              {section.table.title}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-journal-rule bg-journal-paper/60">
                  {section.table.columns.map((col) => (
                    <th
                      key={col}
                      className="px-4 py-2.5 font-sans text-[11.5px] font-semibold uppercase tracking-[0.05em] text-ink-primary"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-journal-rule/70">
                {section.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="transition-colors hover:bg-plasma-50/40"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 align-top leading-[1.55] ${
                          cIdx === 0
                            ? 'font-medium text-ink-primary'
                            : 'tabular-nums font-sans text-ink-body'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.table.caption && (
            <p className="border-t border-journal-rule bg-journal-paper px-4 py-2 font-sans text-[12px] leading-[1.5] text-ink-muted">
              {section.table.caption}
            </p>
          )}
        </div>
      )}

      {section.widget && (
        <div className="mt-7">{renderWidget(section.widget)}</div>
      )}

      {figCount > 0 && section.figures && (
        <div
          className={`mt-7 grid gap-5 ${
            figCount >= 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {section.figures.map((fig) => (
            <FigureLightbox
              key={`${section.id}-${fig.figLabel}-${fig.src}`}
              figure={fig}
              compact={figCount >= 2}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? FLAGSHIP_PROJECTS[projectIndex] : undefined;
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  // Always jump immediately to top on route/slug change (override global smooth scroll)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    if (project?.sections.length) {
      setActiveSectionId(project.sections[0].id);
    }
  }, [slug, project]);

  // Track active section in sticky left Contents TOC
  useEffect(() => {
    if (!project) return;

    const sectionIds = project.sections.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: [0.05, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const nextProject = FLAGSHIP_PROJECTS[(projectIndex + 1) % FLAGSHIP_PROJECTS.length];
  const studyLabel = `Study ${String(projectIndex + 1).padStart(2, '0')} of ${String(
    FLAGSHIP_PROJECTS.length
  ).padStart(2, '0')}`;

  const handleTocClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      setActiveSectionId(sectionId);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-ink-body">
      <Navbar
        name={PROFILE_INFO.name}
        email={PROFILE_INFO.email}
        githubUrl={PROFILE_INFO.githubUrl}
      />

      <main className="mx-auto max-w-editorial px-6 pb-20 pt-8 md:px-8 md:pt-10">
        {/* Top Back Link */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-journal-rule pb-4">
          <Link
            to={`/#${getCategoryAnchor(project.category)}`}
            className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-ink-muted transition-colors hover:text-plasma-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {project.category}</span>
          </Link>
          <span className="tabular-nums font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            {studyLabel}
          </span>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl">
          <p className="journal-kicker">{project.category}</p>
          <h1 className="mt-2.5 font-serif text-[2.1rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[2.65rem] md:text-[2.95rem]">
            {project.title}
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.68] text-ink-body sm:text-[17.5px]">
            {project.subtitle}
          </p>

          {/* Recognition Pill */}
          {project.recognition && (
            <div className="mt-5 inline-flex items-start gap-2 rounded-sm border border-plasma-200 bg-plasma-50 px-3.5 py-2 text-[13px] leading-[1.45] text-plasma-900">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-plasma-700" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Recognition:</strong> {project.recognition}
              </span>
            </div>
          )}

          {/* External Links */}
          {project.links && project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external === false ? undefined : '_blank'}
                  rel={link.external === false ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-journal-rule bg-white px-3 py-1.5 font-mono text-[11.5px] font-medium text-ink-primary transition-colors hover:border-plasma-400 hover:text-plasma-700"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </header>

        {/* 4-Column Metadata Strip */}
        <dl className="mt-9 grid grid-cols-1 gap-4 border-y border-journal-rule py-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {project.metadata.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                {item.label}
              </dt>
              <dd className="mt-1 text-[13.5px] font-medium leading-[1.45] text-ink-primary">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* 4-KPI Monospace Strip */}
        <section
          aria-label="Key quantitative outcomes"
          className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-journal-rule bg-journal-rule lg:grid-cols-4"
        >
          {project.kpis.map((kpi) => (
            <div key={kpi.label} className="bg-journal-paper px-5 py-4">
              <div className="tabular-nums font-mono text-[1.2rem] font-semibold tracking-[-0.02em] text-plasma-700 sm:text-[1.35rem]">
                {kpi.value}
              </div>
              <div className="mt-1 font-sans text-[12px] font-semibold text-ink-primary">
                {kpi.label}
              </div>
              {kpi.sublabel && (
                <div className="mt-0.5 font-sans text-[11px] leading-[1.4] text-ink-muted">
                  {kpi.sublabel}
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Main Nature Article Layout: Sticky TOC + Column */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[184px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <nav
              aria-label="Table of contents"
              className="sticky top-24 border-l border-journal-rule pl-4"
            >
              <div className="mb-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Contents
              </div>
              <ul className="space-y-1.5">
                {project.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => handleTocClick(section.id)}
                        className={`-ml-[17px] block w-full border-l-2 py-1 pl-4 text-left font-sans text-[12.5px] leading-[1.4] transition-colors ${
                          isActive
                            ? 'border-plasma-700 font-semibold text-plasma-700'
                            : 'border-transparent text-ink-muted hover:border-plasma-200 hover:text-ink-primary'
                        }`}
                      >
                        {section.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <article className="min-w-0 max-w-3xl lg:max-w-none">
            {project.sections.map((section) => (
              <ArticleSection key={section.id} section={section} />
            ))}

            {/* Acknowledgments */}
            {project.acknowledgments && (
              <section className="mt-10 rounded-sm border border-journal-rule bg-journal-paper px-6 py-5">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-primary">
                  Acknowledgments &amp; Provenance
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-ink-body">
                  {project.acknowledgments}
                </p>
              </section>
            )}
          </article>
        </div>

        {/* Circular Bottom Pagination */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 flex flex-col justify-between gap-4 border-t border-journal-rule pt-8 sm:flex-row sm:items-center"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-sm border border-journal-rule bg-white px-4 py-2.5 font-sans text-[13px] font-medium text-ink-primary transition-colors hover:border-plasma-300 hover:text-plasma-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Research</span>
          </Link>

          <Link
            to={`/${nextProject.slug}`}
            className="group inline-flex items-center justify-between gap-3 rounded-sm border border-journal-rule bg-white px-4 py-2.5 font-sans text-[13px] font-medium text-ink-primary transition-colors hover:border-plasma-400 hover:bg-plasma-50/60 hover:text-plasma-800 sm:justify-end"
          >
            <div className="text-left sm:text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                Next Study
              </div>
              <div className="font-medium">{nextProject.shortTitle}</div>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-plasma-700 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </main>

      {/* Compact Article Footer */}
      <footer className="border-t border-journal-rule bg-journal-paper">
        <div className="mx-auto flex max-w-editorial flex-col items-start justify-between gap-3 px-6 py-6 text-[12px] text-ink-muted sm:flex-row sm:items-center md:px-8">
          <div className="font-serif text-[14px] text-ink-primary">
            {PROFILE_INFO.name}
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="transition-colors hover:text-plasma-700"
            >
              {PROFILE_INFO.email}
            </a>
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-plasma-700"
            >
              GitHub
            </a>
            <Link
              to="/"
              state={{ scrollTo: 'section-publications' }}
              className="transition-colors hover:text-plasma-700"
            >
              Publications
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
