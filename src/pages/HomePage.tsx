import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { PublicationsSection } from '../components/PublicationsSection';
import { MoreProjectsModal } from '../components/MoreProjectsModal';
import { AboutFooter } from '../components/AboutFooter';
import { CadModelViewer } from '../components/interactive';
import {
  FLAGSHIP_PROJECTS,
  HERO_SLIDES,
  HONORS,
  PROFILE_INFO,
  PUBLICATIONS,
  SECONDARY_PROJECTS,
} from '../data/portfolioData';
import type {
  FlagshipProject,
  InteractiveWidgetId,
  ProjectCategory,
} from '../types/portfolio';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Materials & Thin Films',
  'Molecular Dynamics',
  'Instrumentation & Systems',
];

function isVideoAsset(src: string, explicitType?: 'image' | 'video'): boolean {
  return explicitType === 'video' || src.toLowerCase().endsWith('.mp4');
}

function renderSecondaryWidget(id: InteractiveWidgetId): React.ReactNode {
  if (id === 'cad-sandbox') {
    return (
      <CadModelViewer
        title="Extensible CAD Assembly Slot — RF Sputtering Substrate Holder"
      />
    );
  }
  return null;
}

interface ProjectCardProps {
  project: FlagshipProject;
  index: number;
  featured?: boolean;
}

function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const showVideo = isVideoAsset(project.coverSrc, project.coverType);
  const studyNum = String(index + 1).padStart(2, '0');

  return (
    <Link
      to={`/${project.slug}`}
      className="journal-card group flex flex-col overflow-hidden focus-visible:outline-plasma-700"
    >
      {/* Cover Frame */}
      <div
        className={`relative w-full overflow-hidden border-b border-journal-rule bg-journal-paper ${
          featured ? 'aspect-[16/10]' : 'aspect-[16/9]'
        }`}
      >
        {showVideo ? (
          <video
            src={project.coverSrc}
            poster={project.coverPoster}
            autoPlay
            loop
            muted
            playsInline
            aria-label={project.coverAlt}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <img
            src={project.coverSrc}
            alt={project.coverAlt}
            loading={featured ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-sm border border-white/60 bg-ink-primary/80 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
            Study {studyNum}
          </span>
          {showVideo && (
            <span className="inline-flex items-center gap-1 rounded-sm border border-white/50 bg-plasma-700/90 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-white backdrop-blur-sm">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              MD Loop
            </span>
          )}
        </div>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="journal-kicker">{project.category}</span>
          {project.recognition && (
            <span className="hidden truncate rounded-sm border border-plasma-200 bg-plasma-50 px-2 py-0.5 font-mono text-[10px] font-medium text-plasma-800 sm:inline-block">
              Recognized
            </span>
          )}
        </div>

        <h3
          className={`font-serif font-medium leading-[1.24] text-ink-primary transition-colors group-hover:text-plasma-700 ${
            featured ? 'text-[1.45rem] sm:text-[1.6rem]' : 'text-[1.28rem] sm:text-[1.38rem]'
          }`}
        >
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-[14px] leading-[1.65] text-ink-body">
          {project.cardSummary}
        </p>

        {/* Compact KPI Strip */}
        {project.kpis.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-journal-rule pt-3.5">
            {project.kpis.slice(0, 2).map((kpi) => (
              <div key={kpi.label} className="min-w-0">
                <div className="tabular-nums truncate font-mono text-[13px] font-semibold text-ink-primary">
                  {kpi.value}
                </div>
                <div className="truncate font-sans text-[11px] text-ink-muted">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-journal-rule/80 pt-3">
          <span className="font-mono text-[11px] text-ink-muted">
            {project.metadata[0]?.value ?? ''}
          </span>
          <span className="inline-flex items-center gap-1.5 font-sans text-[12.5px] font-semibold text-plasma-700 transition-transform duration-200 group-hover:translate-x-0.5">
            Read Case Study
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    const targetId = state?.scrollTo || location.hash.replace(/^#/, '');
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [location]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      All: FLAGSHIP_PROJECTS.length,
      'Materials & Thin Films': 0,
      'Molecular Dynamics': 0,
      'Instrumentation & Systems': 0,
    };
    for (const p of FLAGSHIP_PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const showSplitFeaturedGrid = activeFilter === 'All' && filteredProjects.length >= 2;
  const featuredLead = showSplitFeaturedGrid ? filteredProjects.slice(0, 2) : [];
  const remainingGrid = showSplitFeaturedGrid ? filteredProjects.slice(2) : filteredProjects;

  return (
    <div className="min-h-screen bg-white text-ink-body">
      <Navbar
        name={PROFILE_INFO.name}
        email={PROFILE_INFO.email}
        githubUrl={PROFILE_INFO.githubUrl}
      />

      <main>
        <Hero profile={PROFILE_INFO} slides={HERO_SLIDES} />

        {/* Selected Research Band */}
        <section
          id="section-research"
          className="scroll-mt-16 border-b border-journal-rule bg-white"
        >
          <div className="mx-auto max-w-editorial px-6 py-16 md:px-8 md:py-20">
            <div className="flex flex-col gap-6 border-b border-journal-rule pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="journal-kicker">Selected Research &amp; Case Studies</p>
                <h2 className="mt-2 font-serif text-[2rem] font-medium leading-[1.18] tracking-[-0.015em] text-ink-primary sm:text-[2.35rem]">
                  Experimental studies, atomistic simulations &amp; instrumentation
                </h2>
                <p className="mt-3 text-[15px] leading-[1.68] text-ink-body">
                  Full technical dossiers featuring verified experimental figures, interactive
                  datasets, crystal and molecular viewers, and engineering trade-off audits.
                </p>
              </div>

              {/* Filter Pills */}
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter research case studies by category"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(option)}
                      className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-sans text-[12px] font-medium transition-colors ${
                        isActive
                          ? 'border-plasma-700 bg-plasma-700 text-white'
                          : 'border-journal-rule bg-white text-ink-body hover:border-plasma-300 hover:text-plasma-700'
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`tabular-nums font-mono text-[10.5px] ${
                          isActive ? 'text-plasma-100' : 'text-ink-muted'
                        }`}
                      >
                        {categoryCounts[option]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editorial Grid */}
            {showSplitFeaturedGrid ? (
              <div className="mt-9 animate-editorial-in space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
                  {featuredLead.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={FLAGSHIP_PROJECTS.findIndex((p) => p.slug === project.slug)}
                      featured
                    />
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {remainingGrid.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={FLAGSHIP_PROJECTS.findIndex((p) => p.slug === project.slug)}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div
                className={`mt-9 grid animate-editorial-in gap-6 ${
                  remainingGrid.length === 1
                    ? 'max-w-2xl grid-cols-1'
                    : remainingGrid.length === 3
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 md:grid-cols-2'
                }`}
              >
                {remainingGrid.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={FLAGSHIP_PROJECTS.findIndex((p) => p.slug === project.slug)}
                    featured={remainingGrid.length <= 2}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <PublicationsSection publications={PUBLICATIONS} honors={HONORS} />

        <MoreProjectsModal
          projects={SECONDARY_PROJECTS}
          renderWidget={renderSecondaryWidget}
        />
      </main>

      <AboutFooter profile={PROFILE_INFO} />
    </div>
  );
}
