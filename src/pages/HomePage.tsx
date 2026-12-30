import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, Box, FolderGit2, Play } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { ThermotalkersShowcase } from '../components/ThermotalkersShowcase';
import { PublicationsSection } from '../components/PublicationsSection';
import { AboutFooter } from '../components/AboutFooter';
import { SimulationModal } from '../components/SimulationModal';
import { FigureLightbox } from '../components/FigureLightbox';
import {
  CadModelViewer,
  HotPressAbstractViewer,
  MagnetronSputterViewer,
} from '../components/interactive';
import {
  CAD_ASSEMBLIES,
  CAD_GALLERY,
  CAD_HIGHLIGHT,
  FLAGSHIP_PROJECTS,
  HERO_SLIDES,
  HONORS,
  PROFILE_INFO,
  PUBLICATIONS,
  RESEARCH_LAB_NOTE,
  SIMULATION_MODALS,
  THERMOTALKERS_SHOWCASE,
} from '../data/portfolioData';
import type { FlagshipProject, SecondaryProject } from '../types/portfolio';

function isVideoAsset(src: string, explicitType?: 'image' | 'video' | '3d'): boolean {
  return explicitType === 'video' || src.toLowerCase().endsWith('.mp4');
}

interface FlagshipCardProps {
  project: FlagshipProject;
  badgeText?: string;
  featured?: boolean;
  containMedia?: boolean;
  ctaLabel?: string;
}

function FlagshipCard({
  project,
  badgeText,
  featured = false,
  containMedia = true,
  ctaLabel = 'Read Case Study',
}: FlagshipCardProps) {
  const show3d =
    project.coverType === '3d' &&
    (project.coverWidget === 'magnetron-sputterer' ||
      project.coverWidget === 'hot-press-abstract');
  const showVideo = !show3d && isVideoAsset(project.coverSrc, project.coverType);
  const isCntPreview = project.slug === 'lammps-cnt-fracture';

  return (
    <Link
      to={`/${project.slug}`}
      className="journal-card group flex flex-col overflow-hidden focus-visible:outline-plasma-700"
    >
      <div
        className={`relative w-full overflow-hidden border-b border-journal-rule ${
          show3d ? 'bg-[#0F0D18]' : 'bg-white'
        } ${featured ? 'aspect-[16/10]' : 'aspect-[16/10]'}`}
      >
        {show3d && project.coverWidget === 'magnetron-sputterer' ? (
          <MagnetronSputterViewer compact interactive={false} />
        ) : show3d && project.coverWidget === 'hot-press-abstract' ? (
          <HotPressAbstractViewer compact interactive={false} />
        ) : showVideo ? (
          <video
            src={project.coverSrc}
            poster={project.coverPoster}
            autoPlay
            loop
            muted
            playsInline
            aria-label={project.coverAlt}
            className={`h-full w-full bg-white object-contain transition-transform duration-500 ease-out ${
              isCntPreview
                ? 'scale-[1.15] group-hover:scale-[1.18]'
                : 'group-hover:scale-[1.02]'
            }`}
          />
        ) : (
          <img
            src={project.coverSrc}
            alt={project.coverAlt}
            loading={featured ? 'eager' : 'lazy'}
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
              containMedia ? 'bg-white object-contain p-2' : 'object-cover'
            }`}
          />
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
          {badgeText && (
            <span className="rounded-sm border border-white/60 bg-journal-obsidian/85 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
              {badgeText}
            </span>
          )}
          {show3d && (
            <span className="inline-flex items-center gap-1 rounded-sm border border-white/40 bg-plasma-700/90 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-white backdrop-blur-sm">
              3D Live
            </span>
          )}
          {showVideo && (
            <span className="inline-flex items-center gap-1 rounded-sm border border-white/40 bg-plasma-700/90 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-white backdrop-blur-sm">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              Loop
            </span>
          )}
        </div>
      </div>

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
            featured ? 'text-[1.42rem] sm:text-[1.55rem]' : 'text-[1.22rem] sm:text-[1.3rem]'
          }`}
        >
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-[14px] leading-[1.64] text-ink-body">
          {project.cardSummary}
        </p>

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
          <span className="truncate pr-3 font-mono text-[11px] text-ink-muted">
            {project.metadata[0]?.value ?? ''}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-sans text-[12.5px] font-semibold text-plasma-700 transition-transform duration-200 group-hover:translate-x-0.5">
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

interface SimulationModalCardProps {
  project: SecondaryProject;
  badgeText: string;
  onSelect: (project: SecondaryProject) => void;
  horizontal?: boolean;
}

function SimulationModalCard({
  project,
  badgeText,
  onSelect,
  horizontal = false,
}: SimulationModalCardProps) {
  const showVideo = isVideoAsset(project.thumbnailSrc, project.thumbnailType);
  const darkMedia = project.thumbnailSrc.toLowerCase().includes('thermotalkers-demo');

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className={`journal-card group w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-plasma-700 ${
        horizontal ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'
      }`}
    >
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden ${
          horizontal
            ? 'border-b border-journal-rule md:col-span-6 md:border-b-0 md:border-r'
            : 'border-b border-journal-rule'
        } ${darkMedia ? 'bg-black' : 'bg-white'}`}
      >
        {showVideo ? (
          <video
            src={project.thumbnailSrc}
            poster={project.thumbnailPoster}
            autoPlay
            loop
            muted
            playsInline
            className={`h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
              darkMedia ? 'bg-black' : 'bg-white'
            }`}
          />
        ) : (
          <img
            src={project.thumbnailSrc}
            alt={project.thumbnailAlt}
            loading="lazy"
            className={`h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
              darkMedia ? 'bg-black' : 'bg-white p-2'
            }`}
          />
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-sm border border-white/60 bg-journal-obsidian/85 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
            {badgeText}
          </span>
          {showVideo && (
            <span className="inline-flex items-center gap-1 rounded-sm border border-white/40 bg-plasma-700/90 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-white backdrop-blur-sm">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              Loop
            </span>
          )}
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col ${
          horizontal ? 'justify-between p-5 sm:p-7 md:col-span-6' : 'p-5 sm:p-6'
        }`}
      >
        <span className="journal-kicker mb-2">{project.category}</span>

        <h3 className="font-serif text-[1.22rem] sm:text-[1.3rem] font-medium leading-[1.24] text-ink-primary transition-colors group-hover:text-plasma-700">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-[14px] leading-[1.64] text-ink-body">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-journal-rule pt-3.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-journal-rule bg-journal-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-journal-rule/80 pt-3">
          <span className="font-mono text-[11px] text-ink-muted">
            {showVideo ? 'Trajectory + Projections' : 'Source Parameters'}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-sans text-[12.5px] font-semibold text-plasma-700 transition-transform duration-200 group-hover:translate-x-0.5">
            Inspect Simulation
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
}

export default function HomePage() {
  const location = useLocation();
  const [activeSimModal, setActiveSimModal] = useState<SecondaryProject | null>(null);
  const [activeCadIdx, setActiveCadIdx] = useState(0);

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

  const researchProjects = FLAGSHIP_PROJECTS.filter((p) => p.category === 'Research');
  const simulationFlagships = FLAGSHIP_PROJECTS.filter((p) => p.category === 'Simulations');
  const lammpsModals = SIMULATION_MODALS.filter(
    (s) => s.id === 'lammps-cunw-zn5' || s.id === 'sw-silicon-md'
  );
  const femSim = SIMULATION_MODALS.find((s) => s.id === 'impeller-fem');
  const matlabSim = SIMULATION_MODALS.find((s) => s.id === 'boids-matlab');
  const codingProjects = FLAGSHIP_PROJECTS.filter((p) => p.category === 'Coding & Embedded');
  const activeCad = CAD_ASSEMBLIES[activeCadIdx] ?? CAD_ASSEMBLIES[0];

  return (
    <div className="min-h-screen bg-white text-ink-body">
      <Navbar
        name={PROFILE_INFO.name}
        email={PROFILE_INFO.email}
        githubUrl={PROFILE_INFO.githubUrl}
      />

      <main>
        <Hero
          profile={PROFILE_INFO}
          slides={HERO_SLIDES}
          onOpenSimulationModal={(modalId) => {
            const target = SIMULATION_MODALS.find((m) => m.id === modalId);
            if (target) setActiveSimModal(target);
          }}
        />

        {/* 01 · RESEARCH (bg-white) */}
        <section
          id="section-research"
          aria-labelledby="research-heading"
          className="scroll-mt-16 border-b border-journal-rule bg-white"
        >
          <div className="mx-auto max-w-editorial px-6 py-16 md:px-8 md:py-20">
            <div className="flex flex-col gap-4 border-b border-journal-rule pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="journal-kicker">01 · Experimental Research</p>
                <h2
                  id="research-heading"
                  className="mt-2 font-serif text-[2rem] font-medium leading-[1.16] tracking-[-0.015em] text-ink-primary sm:text-[2.35rem]"
                >
                  Thin-Film Physics &amp; Electrochemical Interfaces
                </h2>
              </div>
              <p className="max-w-[40ch] text-[13.5px] leading-relaxed text-ink-muted">
                Laboratory investigations backed by verified GI-XRD, XRR, Raman, EIS, and Van der
                Pauw datasets with interactive analysis tools.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
              {researchProjects.map((project, idx) => (
                <FlagshipCard
                  key={project.slug}
                  project={project}
                  badgeText={`Research ${String(idx + 1).padStart(2, '0')}`}
                  featured
                />
              ))}
            </div>
            {/* Companion Lab Research Note (Cross-linked to CAD Gallery) */}
            <button
              type="button"
              onClick={() => setActiveSimModal(RESEARCH_LAB_NOTE)}
              className="journal-card group mt-6 flex w-full flex-col overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-plasma-700 md:flex-row"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-journal-rule bg-journal-obsidian md:aspect-auto md:w-[320px] md:border-b-0 md:border-r">
                <img
                  src={RESEARCH_LAB_NOTE.thumbnailSrc}
                  alt={RESEARCH_LAB_NOTE.thumbnailAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute left-3 top-3 rounded-sm border border-white/60 bg-journal-obsidian/85 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
                  Lab Note
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                <span className="journal-kicker">
                  Electrochemistry &amp; Surface Engineering · Lab Study
                </span>
                <h3 className="mt-1.5 font-serif text-[1.28rem] font-medium leading-[1.24] text-ink-primary transition-colors group-hover:text-plasma-700">
                  {RESEARCH_LAB_NOTE.title}
                </h3>
                <p className="mt-2 max-w-[68ch] text-[13.5px] leading-[1.64] text-ink-body">
                  {RESEARCH_LAB_NOTE.summary}
                </p>
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {RESEARCH_LAB_NOTE.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-journal-rule bg-journal-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-sans text-[12.5px] font-semibold text-plasma-700 transition-transform duration-200 group-hover:translate-x-0.5">
                    Inspect Lab Note
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* 02 · SIMULATIONS (bg-journal-paper) */}
        <section
          id="section-simulations"
          aria-labelledby="simulations-heading"
          className="scroll-mt-16 border-b border-journal-rule bg-journal-paper"
        >
          <div className="mx-auto max-w-editorial px-6 py-16 md:px-8 md:py-20">
            <div className="flex flex-col gap-4 border-b border-journal-rule pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="journal-kicker">02 · Computational &amp; Atomistic Modeling</p>
                <h2
                  id="simulations-heading"
                  className="mt-2 font-serif text-[2rem] font-medium leading-[1.16] tracking-[-0.015em] text-ink-primary sm:text-[2.35rem]"
                >
                  Simulations
                </h2>
              </div>
              <p className="max-w-[44ch] text-[13.5px] leading-relaxed text-ink-muted">
                LAMMPS molecular dynamics (AIREBO, OPLS-AA, EAM Cu, Cu–Zn EAM/Alloy,
                Stillinger–Weber Si), Simcenter Nastran FEM, and 3D collective-dynamics models in
                MATLAB.
              </p>
            </div>

            {/* Subsection 1: Molecular Dynamics (MD) Simulations — LAMMPS */}
            <div className="mt-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="journal-kicker">Atomistic Modeling · LAMMPS · OVITO &amp; Python</p>
                  <h3 className="mt-1 font-serif text-[1.45rem] font-medium leading-[1.24] text-ink-primary">
                    Molecular Dynamics (MD) Simulations — LAMMPS
                  </h3>
                </div>
                <p className="font-mono text-[11px] text-ink-muted">
                  {simulationFlagships.length + lammpsModals.length} LAMMPS studies
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
                {simulationFlagships.map((project, idx) => (
                  <FlagshipCard
                    key={project.slug}
                    project={project}
                    badgeText={`MD ${String(idx + 1).padStart(2, '0')}`}
                    ctaLabel="Read Case Study"
                  />
                ))}
                {lammpsModals.map((sim, idx) => (
                  <SimulationModalCard
                    key={sim.id}
                    project={sim}
                    badgeText={`MD ${String(simulationFlagships.length + idx + 1).padStart(2, '0')}`}
                    onSelect={setActiveSimModal}
                  />
                ))}
              </div>
            </div>

            {/* Subsection 2: Finite Element Method (FEM) Simulations — Simcenter Nastran */}
            {femSim && (
              <div className="mt-12 border-t border-journal-rule/80 pt-9">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="journal-kicker">
                      Structural Mechanics · Simcenter Nastran · Siemens NX
                    </p>
                    <h3 className="mt-1 font-serif text-[1.45rem] font-medium leading-[1.24] text-ink-primary">
                      Finite Element Method (FEM) Simulations — Simcenter Nastran
                    </h3>
                  </div>
                  <p className="font-mono text-[11px] text-ink-muted">
                    1 SOL 101 linear static study
                  </p>
                </div>

                <div className="mt-5">
                  <SimulationModalCard
                    project={femSim}
                    badgeText="FEM 01"
                    onSelect={setActiveSimModal}
                    horizontal
                  />
                </div>
              </div>
            )}

            {/* Subsection 3: Agent-Based & Collective Dynamics — MATLAB */}
            {matlabSim && (
              <div className="mt-12 border-t border-journal-rule/80 pt-9">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="journal-kicker">Swarm Kinematics · MATLAB · KD-Tree Search</p>
                    <h3 className="mt-1 font-serif text-[1.45rem] font-medium leading-[1.24] text-ink-primary">
                      Agent-Based &amp; Collective Dynamics — MATLAB
                    </h3>
                  </div>
                  <p className="font-mono text-[11px] text-ink-muted">
                    1 MATLAB collective-dynamics study
                  </p>
                </div>

                <div className="mt-5">
                  <SimulationModalCard
                    project={matlabSim}
                    badgeText="MATLAB 01"
                    onSelect={setActiveSimModal}
                    horizontal
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 03 · CODING & EMBEDDED SYSTEMS (bg-white) */}
        <section
          id="section-coding"
          aria-labelledby="coding-heading"
          className="scroll-mt-16 border-b border-journal-rule bg-white"
        >
          <div className="mx-auto max-w-editorial px-6 py-16 md:px-8 md:py-20">
            <div className="flex flex-col gap-4 border-b border-journal-rule pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="journal-kicker">03 · Firmware, Robotics &amp; Scientific Software</p>
                <h2
                  id="coding-heading"
                  className="mt-2 font-serif text-[2rem] font-medium leading-[1.16] tracking-[-0.015em] text-ink-primary sm:text-[2.35rem]"
                >
                  Coding &amp; Embedded Systems
                </h2>
              </div>
              <p className="max-w-[42ch] text-[13.5px] leading-relaxed text-ink-muted">
                STM32 instrumentation firmware, ROS 2 Jazzy state estimation, ESP32 wireless
                telemetry, and accessible Arduino C++ hardware.
              </p>
            </div>

            <div className="mt-9">
              <ThermotalkersShowcase data={THERMOTALKERS_SHOWCASE} />
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
              {codingProjects
                .filter((p) => p.slug !== 'thermotalkers')
                .map((project, idx) => (
                  <FlagshipCard
                    key={project.slug}
                    project={project}
                    badgeText={`Code ${String(idx + 1).padStart(2, '0')}`}
                    ctaLabel="Read Build Dossier"
                  />
                ))}
            </div>
          </div>
        </section>

        {/* 04 · CAD PROJECTS (bg-journal-paper) */}
        <section
          id="section-cad"
          aria-labelledby="cad-heading"
          className="scroll-mt-16 bg-journal-paper"
        >
          <div className="mx-auto max-w-editorial px-6 py-16 md:px-8 md:py-20">
            <div className="flex flex-col gap-4 border-b border-journal-rule pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="journal-kicker">04 · Mechanical Design &amp; 3D Assemblies</p>
                <h2
                  id="cad-heading"
                  className="mt-2 font-serif text-[2rem] font-medium leading-[1.16] tracking-[-0.015em] text-ink-primary sm:text-[2.35rem]"
                >
                  CAD Projects
                </h2>
              </div>
              <p className="max-w-[42ch] text-[13.5px] leading-relaxed text-ink-muted">
                Interactive WebGL CAD assembly bay pre-wired for upcoming SolidWorks, Siemens NX,
                and Fusion 360 `.glb` exports.
              </p>
            </div>

            {/* Inline Interactive 3D CAD Viewport Card */}
            {activeCad && (
              <div className="mt-9 overflow-hidden rounded-sm border border-journal-rule bg-white shadow-card">
                {CAD_ASSEMBLIES.length > 1 && (
                  <div
                    role="tablist"
                    aria-label="CAD assembly selector"
                    className="flex flex-wrap gap-2 border-b border-journal-rule bg-journal-paper px-5 py-3"
                  >
                    {CAD_ASSEMBLIES.map((item, idx) => {
                      const active = idx === activeCadIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCadIdx(idx)}
                          className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                            active
                              ? 'border-plasma-700 bg-plasma-700 text-white'
                              : 'border-journal-rule bg-white text-ink-body hover:border-plasma-300 hover:text-plasma-700'
                          }`}
                        >
                          <Box className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Live Inline 3D CAD Viewer */}
                  <div className="border-b border-journal-rule bg-journal-paper/40 p-4 lg:col-span-7 lg:border-b-0 lg:border-r">
                    <CadModelViewer
                      modelUrl={activeCad.modelUrl}
                      title={activeCad.title}
                    />
                  </div>

                  {/* Right: Assembly Spec Sheet */}
                  <div className="flex flex-col justify-between p-6 lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-sm border border-plasma-200 bg-plasma-50 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-plasma-800">
                          {activeCad.status}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-[1.45rem] font-medium leading-[1.24] text-ink-primary">
                        {activeCad.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-ink-muted">
                        {activeCad.subtitle}
                      </p>

                      <p className="mt-4 text-[14px] leading-[1.68] text-ink-body">
                        {activeCad.summary}
                      </p>

                      {/* Software Badges */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {activeCad.software.map((sw) => (
                          <span
                            key={sw}
                            className="rounded-sm border border-journal-rule bg-journal-paper px-2.5 py-1 font-mono text-[10.5px] font-medium text-ink-primary"
                          >
                            {sw}
                          </span>
                        ))}
                      </div>

                      {/* Metadata Spec Rows */}
                      <dl className="mt-5 divide-y divide-journal-rule/80 border-y border-journal-rule">
                        {activeCad.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-2.5 text-[12.5px]"
                          >
                            <dt className="font-mono text-[10.5px] uppercase tracking-[0.05em] text-ink-muted">
                              {spec.label}
                            </dt>
                            <dd className="font-medium text-ink-primary">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {activeCad.dropInNote && (
                      <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-plasma-200/80 bg-plasma-50/70 px-3.5 py-3 text-[12px] leading-relaxed text-ink-body">
                        <FolderGit2
                          className="mt-0.5 h-4 w-4 shrink-0 text-plasma-700"
                          aria-hidden="true"
                        />
                        <span>{activeCad.dropInNote}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Siemens NX CAD Dump Gallery */}
            <div className="mt-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="journal-kicker">Siemens NX Archive · Native .prt Parts</p>
                  <h3 className="mt-1 font-serif text-[1.45rem] font-medium leading-[1.24] text-ink-primary">
                    Part, Assembly &amp; Drafting Gallery
                  </h3>
                </div>
                <p className="font-mono text-[11px] text-ink-muted">
                  {CAD_GALLERY.length} native Siemens NX .prt previews
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {CAD_GALLERY.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-sm border border-journal-rule bg-white shadow-card"
                  >
                    <FigureLightbox
                      compact
                      figure={{
                        src: item.previewSrc,
                        alt: item.previewAlt,
                        figLabel: `CAD ${String(idx + 1).padStart(2, '0')}`,
                        caption: `${item.filename} (${item.fileSizeKb})`,
                      }}
                    />
                    <div className="flex flex-1 flex-col border-t border-journal-rule/80 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-plasma-700">
                          {item.category}
                        </span>
                        <span className="rounded-sm border border-journal-rule bg-journal-paper px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                          {item.software}
                        </span>
                      </div>
                      <h4 className="mt-2 font-serif text-[1.08rem] font-medium leading-snug text-ink-primary">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 flex-1 text-[12.5px] leading-[1.58] text-ink-body">
                        {item.summary}
                      </p>
                      {item.detailModal && (
                        <div className="mt-3.5 border-t border-journal-rule/80 pt-3">
                          <button
                            type="button"
                            onClick={() => setActiveSimModal(item.detailModal!)}
                            className="group inline-flex items-center gap-1.5 font-sans text-[12.5px] font-semibold text-plasma-700 transition-colors hover:text-plasma-800"
                          >
                            <span>Read More · View 2D Drawing</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Companion CAD Leadership Card */}
            <div className="mt-6 rounded-sm border border-journal-rule bg-white p-6 shadow-card sm:p-7">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-plasma-700">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {CAD_HIGHLIGHT.kicker}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-[1.45rem] font-medium leading-[1.24] text-ink-primary">
                    {CAD_HIGHLIGHT.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    {CAD_HIGHLIGHT.period}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.68] text-ink-body">
                    {CAD_HIGHLIGHT.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {CAD_HIGHLIGHT.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-journal-rule bg-journal-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid shrink-0 grid-cols-3 gap-4 border-t border-journal-rule pt-5 lg:w-[360px] lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  {CAD_HIGHLIGHT.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="tabular-nums font-mono text-[15px] font-semibold leading-tight text-ink-primary">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[11px] font-medium leading-snug text-ink-body">
                        {m.label}
                      </div>
                      {m.sublabel && (
                        <div className="mt-0.5 text-[10px] text-ink-muted">{m.sublabel}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 · PUBLICATIONS & HONORS (bg-white) */}
        <PublicationsSection publications={PUBLICATIONS} honors={HONORS} />
      </main>

      {/* 06 · ABOUT & TECHNICAL PROFILE (bg-journal-paper + obsidian footer) */}
      <AboutFooter profile={PROFILE_INFO} />

      <SimulationModal
        project={activeSimModal}
        onClose={() => setActiveSimModal(null)}
      />
    </div>
  );
}
