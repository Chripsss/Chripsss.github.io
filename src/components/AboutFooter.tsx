import { useState } from 'react';
import { Check, Copy, Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';

export interface AboutFooterProps {
  profile: ProfileInfo;
}

async function copyTextSafe(text: string): Promise<boolean> {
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

export function AboutFooter({ profile }: AboutFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextSafe(profile.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="section-about"
      aria-labelledby="about-heading"
      className="bg-journal-paper border-t border-journal-rule scroll-mt-16"
    >
      <div className="max-w-editorial mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="pb-8 border-b border-journal-rule">
          <p className="journal-kicker mb-2">About &amp; Technical Matrix</p>
          <h2
            id="about-heading"
            className="font-serif text-[2rem] sm:text-[2.35rem] font-medium leading-[1.15] tracking-[-0.015em] text-journal-ink"
          >
            Profile, Education &amp; Laboratory Capabilities
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Portrait & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <div className="overflow-hidden rounded-sm border border-journal-rule bg-white shadow-card max-w-[320px]">
              <img
                src={profile.portraitSrc}
                alt={`Portrait of ${profile.name}`}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="px-4 py-3 border-t border-journal-rule bg-white">
                <p className="font-serif text-[1.08rem] font-medium text-journal-ink">
                  {profile.name}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-journal-muted">
                  <MapPin className="w-3 h-3 text-plasma-700" aria-hidden="true" />
                  <span>{profile.location}</span>
                </p>
              </div>
            </div>

            {/* Direct Contact Panel */}
            <div className="border border-journal-rule bg-white rounded-sm p-4 max-w-[320px] space-y-2.5">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-journal-muted">
                Direct Contact
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm border border-journal-rule hover:border-plasma-300 bg-journal-paper/60 hover:bg-plasma-50/60 text-left transition-colors"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Mail className="w-3.5 h-3.5 text-plasma-700 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-journal-ink truncate">
                    {profile.email}
                  </span>
                </span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-plasma-700 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-journal-muted shrink-0" aria-hidden="true" />
                )}
              </button>

              {copied && (
                <p className="font-mono text-[10.5px] text-plasma-700">
                  Email copied to clipboard.
                </p>
              )}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border border-journal-rule hover:border-plasma-300 bg-white text-[12.5px] font-medium text-journal-ink hover:text-plasma-800 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border border-journal-rule hover:border-plasma-300 bg-white text-[12.5px] font-medium text-journal-ink hover:text-plasma-800 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Education + 6-Row Technical Skills Table */}
          <div className="lg:col-span-8 space-y-10">
            {/* Education Block */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-4 h-4 text-plasma-700" aria-hidden="true" />
                <h3 className="font-serif text-[1.45rem] font-medium text-journal-ink">
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                {profile.education.map((edu) => (
                  <div
                    key={`${edu.institution}-${edu.period}`}
                    className="border border-journal-rule bg-white rounded-sm p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div>
                        <h4 className="font-medium text-[15.5px] text-journal-ink">
                          {edu.institution}
                        </h4>
                        <p className="text-[14px] text-journal-body mt-0.5">{edu.degree}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <span className="font-mono text-[11px] text-journal-muted tabular-nums">
                          {edu.period}
                        </span>
                        <span className="px-2 py-0.5 rounded-sm bg-plasma-50 border border-plasma-200 font-mono text-[11px] font-semibold text-plasma-800 tabular-nums">
                          GPA {edu.gpa}
                        </span>
                      </div>
                    </div>

                    {edu.highlights.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 border-t border-journal-rule/80 pt-3">
                        {edu.highlights.map((item) => (
                          <li
                            key={item}
                            className="text-[13.5px] leading-[1.6] text-journal-body pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-[1.5px] before:bg-plasma-600"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Technical Skills Table */}
            <div>
              <h3 className="font-serif text-[1.45rem] font-medium text-journal-ink mb-4">
                Technical &amp; Experimental Capabilities
              </h3>

              <div className="border border-journal-rule bg-white rounded-sm overflow-hidden">
                <table className="w-full border-collapse text-left">
                  <tbody className="divide-y divide-journal-rule">
                    {profile.skills.map((group) => (
                      <tr
                        key={group.category}
                        className="flex flex-col sm:table-row hover:bg-plasma-50/20 transition-colors"
                      >
                        <th
                          scope="row"
                          className="sm:w-[30%] px-4 py-3 sm:py-3.5 align-top font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-journal-ink bg-journal-paper/70 sm:border-r border-journal-rule"
                        >
                          {group.category}
                        </th>
                        <td className="px-4 py-3 sm:py-3.5 text-[13.5px] leading-[1.6] text-journal-body">
                          {group.items.join(' · ')}
                        </td>
                      </tr>
                    ))}

                    {profile.languages.length > 0 && (
                      <tr className="flex flex-col sm:table-row bg-journal-paper/35">
                        <th
                          scope="row"
                          className="sm:w-[30%] px-4 py-3 sm:py-3.5 align-top font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-plasma-800 bg-plasma-50/60 sm:border-r border-journal-rule"
                        >
                          Languages
                        </th>
                        <td className="px-4 py-3 sm:py-3.5 text-[13.5px] leading-[1.6] text-journal-body">
                          {profile.languages.join(' · ')}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-journal-obsidian border-t border-white/[0.08]">
        <div className="max-w-editorial mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/55">
          <p className="font-mono tracking-[0.02em] tabular-nums">
            © 2026 · {profile.name} · {profile.location}
          </p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-plasma-300 transition-colors"
            >
              GitHub
            </a>
            <span className="text-white/20" aria-hidden="true">
              /
            </span>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-plasma-300 transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-white/20" aria-hidden="true">
              /
            </span>
            <span className="text-white/45">{profile.email}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
