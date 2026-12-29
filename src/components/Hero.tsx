import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import type { HeroSlide, ProfileInfo } from '../types/portfolio';
import { MagnetronSputterViewer } from './interactive/MagnetronSputterViewer';
import { HotPressAbstractViewer } from './interactive/HotPressAbstractViewer';
import { ThermotalkersAssemblyViewer } from './interactive/ThermotalkersAssemblyViewer';

export interface HeroProps {
  profile: ProfileInfo;
  slides: HeroSlide[];
  onOpenSimulationModal?: (modalId: string) => void;
}

async function copyEmailSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function isDarkHeroVideo(src: string): boolean {
  const lower = src.toLowerCase();
  if (lower.includes('thermotalkers-demo') || lower.includes('md-cunw-zn5')) {
    return true;
  }
  if (
    lower.includes('md-cnt-fracture') ||
    lower.includes('md-silicon-sw') ||
    lower.includes('md-cu-')
  ) {
    return false;
  }
  return lower.includes('portrait') || lower.includes('dark');
}

export function Hero({ profile, slides, onOpenSimulationModal }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const handleExploreClick = () => {
    const el = document.getElementById('section-research');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyEmailSafe(profile.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      aria-label="Research profile introduction"
      className="relative hero-plasma-bg overflow-hidden border-b border-white/[0.08]"
    >
      {/* Subtle crystalline lattice overlay */}
      <div
        className="absolute inset-0 hero-crystal-grid pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-editorial mx-auto px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Identity & Thesis */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="w-6 h-[1px] bg-plasma-400/80" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-plasma-300">
                {profile.heroKicker}
              </span>
            </div>

            <h1 className="font-serif text-[2.6rem] sm:text-[3.25rem] lg:text-[3.45rem] font-medium leading-[1.05] tracking-[-0.02em] text-white">
              {profile.name}
            </h1>

            <p className="mt-4 text-[15px] sm:text-[15.5px] font-medium text-white/85 leading-snug">
              {profile.heroRole}
            </p>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/65 max-w-[46ch]">
              {profile.heroThesis}
            </p>

            {/* Primary & Academic Links */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExploreClick}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-plasma-700 hover:bg-plasma-600 text-white text-[13.5px] font-medium transition-colors shadow-sm"
              >
                <span>Explore Research</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-sm border border-white/15 hover:border-plasma-400/60 bg-white/[0.04] hover:bg-white/[0.08] text-white/90 text-[13.5px] font-medium transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-sm border border-white/15 hover:border-plasma-400/60 bg-white/[0.04] hover:bg-white/[0.08] text-white/90 text-[13.5px] font-medium transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-sm border border-plasma-400/35 hover:border-plasma-300/70 bg-plasma-700/15 hover:bg-plasma-700/30 text-plasma-200 hover:text-white text-[13.5px] font-medium transition-colors"
                title={`Copy ${profile.email}`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-plasma-300" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-5 font-mono text-[11px] text-white/45 tracking-[0.02em]">
              {profile.email} · {profile.location}
            </p>
          </div>

          {/* Right Column: Nature-Highlight Featured Card */}
          {activeSlide && (
            <div className="lg:col-span-7">
              <div className="bg-white rounded-sm shadow-highlight overflow-hidden border border-white/15">
                {/* Card Header + 6-Tab Switcher */}
                <div className="px-4 sm:px-5 pt-3.5 bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-journal-muted">
                      Featured Research &amp; Simulations
                    </span>
                    <span className="font-mono text-[10.5px] text-journal-muted tabular-nums">
                      {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Featured research highlights"
                    className="mt-2.5 flex items-center gap-2.5 sm:gap-3 overflow-x-auto border-t border-journal-rule/60 pt-1 -mb-[1px]"
                  >
                    {slides.map((slide, idx) => {
                      const selected = idx === activeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-controls={`hero-slide-panel-${slide.id}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`shrink-0 pb-2 pt-1.5 px-0.5 text-[11px] sm:text-[11.5px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                            selected
                              ? 'border-plasma-700 text-journal-ink'
                              : 'border-transparent text-journal-muted hover:text-journal-ink'
                          }`}
                        >
                          <span className="font-mono text-[10px] text-plasma-700/80 mr-1 tabular-nums">
                            0{idx + 1}
                          </span>
                          {slide.tabLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slide Panel */}
                <div
                  key={activeSlide.id}
                  id={`hero-slide-panel-${activeSlide.id}`}
                  role="tabpanel"
                  className="animate-editorial-in"
                >
                  {/* Media Stage */}
                  <div
                    className={`relative aspect-[16/10] border-y border-journal-rule overflow-hidden ${
                      activeSlide.mediaType === 'video' && isDarkHeroVideo(activeSlide.mediaSrc)
                        ? activeSlide.mediaSrc.toLowerCase().includes('md-cunw-zn5')
                          ? 'bg-black'
                          : 'bg-journal-obsidian'
                        : 'bg-journal-paper'
                    }`}
                  >
                    {activeSlide.mediaType === '3d' &&
                    activeSlide.widgetId === 'magnetron-sputterer' ? (
                      <MagnetronSputterViewer compact interactive />
                    ) : activeSlide.mediaType === '3d' &&
                      activeSlide.widgetId === 'hot-press-abstract' ? (
                      <HotPressAbstractViewer compact interactive />
                    ) : activeSlide.mediaType === '3d' &&
                      activeSlide.widgetId === 'thermotalkers-assembly' ? (
                      <ThermotalkersAssemblyViewer compact interactive />
                    ) : activeSlide.mediaType === 'video' ? (
                      isDarkHeroVideo(activeSlide.mediaSrc) ? (
                        <div
                          className={`flex h-full w-full items-center justify-center ${
                            activeSlide.mediaSrc.toLowerCase().includes('md-cunw-zn5')
                              ? 'bg-black'
                              : 'bg-journal-obsidian px-4'
                          }`}
                        >
                          <video
                            key={activeSlide.mediaSrc}
                            src={activeSlide.mediaSrc}
                            poster={activeSlide.posterSrc}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="h-full w-auto max-w-full object-contain"
                          />
                        </div>
                      ) : (
                        <video
                          key={activeSlide.mediaSrc}
                          src={activeSlide.mediaSrc}
                          poster={activeSlide.posterSrc}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-contain bg-white"
                        />
                      )
                    ) : (
                      <img
                        key={activeSlide.mediaSrc}
                        src={activeSlide.mediaSrc}
                        alt={activeSlide.title}
                        className="w-full h-full object-contain bg-white p-2 sm:p-3"
                      />
                    )}

                    {/* Restrained Metric Badge */}
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-sm bg-journal-obsidian/90 backdrop-blur-sm border border-white/15 shadow-sm">
                      <span className="font-mono text-[11px] font-medium text-plasma-200 tabular-nums">
                        {activeSlide.metric}
                      </span>
                    </div>
                  </div>

                  {/* Caption & CTA */}
                  <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="max-w-[54ch]">
                      <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-plasma-700 mb-1.5">
                        {activeSlide.kicker}
                      </p>
                      <h2 className="font-serif text-[1.25rem] sm:text-[1.4rem] font-medium leading-[1.25] text-journal-ink">
                        {activeSlide.title}
                      </h2>
                      <p className="mt-2 text-[13.5px] leading-[1.58] text-journal-body">
                        {activeSlide.summary}
                      </p>
                    </div>

                    {activeSlide.modalId && onOpenSimulationModal ? (
                      <button
                        type="button"
                        onClick={() => onOpenSimulationModal(activeSlide.modalId!)}
                        className="shrink-0 inline-flex items-center gap-1.5 text-[13px] font-semibold text-plasma-700 hover:text-plasma-800 group transition-colors pb-0.5"
                      >
                        <span>{activeSlide.ctaLabel}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <Link
                        to={`/${activeSlide.routeSlug ?? ''}`}
                        className="shrink-0 inline-flex items-center gap-1.5 text-[13px] font-semibold text-plasma-700 hover:text-plasma-800 group transition-colors pb-0.5"
                      >
                        <span>{activeSlide.ctaLabel}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
