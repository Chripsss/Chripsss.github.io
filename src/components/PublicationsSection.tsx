import { useState } from 'react';
import { Award, Check, Copy, ExternalLink } from 'lucide-react';
import type { HonorItem, PublicationItem } from '../types/portfolio';

export interface PublicationsSectionProps {
  publications: PublicationItem[];
  honors: HonorItem[];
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

function getStatusPillClasses(status: string): string {
  const s = status.toLowerCase();
  if (s.includes('review') || s.includes('submitted')) {
    return 'bg-plasma-50 text-plasma-800 border-plasma-200';
  }
  if (s.includes('publish') || s.includes('proceeding')) {
    return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  }
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

function renderFormattedAuthors(authors: string) {
  const match = authors.match(/(Christian\s+(?:A\.|Abhipraya)\s+Keintjem|C\.\s*A\.\s*Keintjem\*?|Keintjem,\s*C\.\s*A\.?)/i);
  if (!match || match.index === undefined) return authors;
  const start = match.index;
  const end = start + match[0].length;
  return (
    <>
      {authors.slice(0, start)}
      <strong className="font-semibold text-journal-ink">{authors.slice(start, end)}</strong>
      {authors.slice(end)}
    </>
  );
}

function renderHonorLinkedText(text: string, url?: string, linkText?: string) {
  if (!url || !linkText || !text.includes(linkText)) {
    return text;
  }
  const start = text.indexOf(linkText);
  const end = start + linkText.length;
  return (
    <>
      {text.slice(0, start)}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-inherit hover:underline decoration-current/45 underline-offset-2 transition-opacity hover:opacity-85"
      >
        {linkText}
        <ExternalLink
          className="inline-block w-3 h-3 ml-1 -mt-0.5 align-middle opacity-70"
          aria-hidden="true"
        />
      </a>
      {text.slice(end)}
    </>
  );
}

export function PublicationsSection({ publications, honors }: PublicationsSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (id: string, kind: 'bibtex' | 'apa', text: string) => {
    const ok = await copyTextSafe(text);
    if (ok) {
      const key = `${id}-${kind}`;
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    }
  };

  return (
    <section
      id="section-publications"
      aria-labelledby="publications-heading"
      className="bg-white border-t border-journal-rule scroll-mt-16"
    >
      <div className="max-w-editorial mx-auto px-6 lg:px-8 py-16 lg:py-20">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-journal-rule">
          <div>
            <p className="journal-kicker mb-2">05 · Scholarly Output &amp; Recognition</p>
            <h2
              id="publications-heading"
              className="font-serif text-[2rem] sm:text-[2.35rem] font-medium leading-[1.15] tracking-[-0.015em] text-journal-ink"
            >
              Manuscripts, Proceedings &amp; Scientific Writing
            </h2>
          </div>
          <p className="text-[13.5px] text-journal-muted max-w-[38ch] leading-relaxed">
            Peer-reviewed proceedings, submitted journal articles, and regional energy outreach with ready-to-copy citations.
          </p>
        </div>

        {/* Publications List */}
        <ol className="divide-y divide-journal-rule border-b border-journal-rule bg-white">
          {publications.map((pub, index) => {
            const bibCopied = copiedKey === `${pub.id}-bibtex`;
            const apaCopied = copiedKey === `${pub.id}-apa`;
            const externalHref =
              pub.url ?? (pub.doi ? `https://doi.org/${pub.doi.replace(/^https?:\/\/doi\.org\//i, '')}` : undefined);

            return (
              <li
                key={pub.id}
                className="px-5 sm:px-7 py-6 sm:py-7 grid grid-cols-1 md:grid-cols-[44px_minmax(0,1fr)] gap-3 md:gap-5 hover:bg-plasma-50/25 transition-colors"
              >
                <div className="font-mono text-[12px] font-medium text-journal-muted tabular-nums pt-0.5">
                  [{String(index + 1).padStart(2, '0')}]
                </div>

                <div>
                  {/* Status / Type / Year */}
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-sm border font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] ${getStatusPillClasses(
                        pub.status
                      )}`}
                    >
                      {pub.status}
                    </span>
                    <span className="font-mono text-[11px] text-journal-muted">{pub.type}</span>
                    <span className="text-journal-muted/50" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-[11px] text-journal-muted tabular-nums">
                      {pub.year}
                    </span>
                  </div>

                  {/* Serif Paper Title */}
                  <h3 className="font-serif text-[1.28rem] sm:text-[1.42rem] font-medium leading-[1.28] text-journal-ink">
                    {externalHref ? (
                      <a
                        href={externalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-plasma-700 transition-colors"
                      >
                        {pub.title}
                      </a>
                    ) : (
                      pub.title
                    )}
                  </h3>

                  {/* Authors */}
                  <p className="mt-2 text-[13.5px] leading-relaxed text-journal-body">
                    {renderFormattedAuthors(pub.authors)}
                  </p>

                  {/* Venue & DOI */}
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px]">
                    <span className="italic text-journal-ink/85">{pub.venue}</span>
                    {pub.doi && (
                      <a
                        href={`https://doi.org/${pub.doi.replace(/^https?:\/\/doi\.org\//i, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11.5px] text-plasma-700 hover:text-plasma-800 hover:underline tabular-nums"
                      >
                        <span>DOI: {pub.doi.replace(/^https?:\/\/doi\.org\//i, '')}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {!pub.doi && pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11.5px] text-plasma-700 hover:text-plasma-800 hover:underline"
                      >
                        <span>Read Article</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {/* Summary */}
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-journal-body max-w-[78ch]">
                    {pub.summary}
                  </p>

                  {/* Citation Buttons */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(pub.id, 'bibtex', pub.bibtex)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border font-mono text-[11px] font-medium transition-colors ${
                        bibCopied
                          ? 'bg-plasma-50 border-plasma-300 text-plasma-800'
                          : 'bg-white border-journal-rule hover:border-plasma-300 text-journal-body hover:text-plasma-800'
                      }`}
                    >
                      {bibCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-plasma-700" aria-hidden="true" />
                          <span>Copied BibTeX</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy BibTeX</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(pub.id, 'apa', pub.apa)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border font-mono text-[11px] font-medium transition-colors ${
                        apaCopied
                          ? 'bg-plasma-50 border-plasma-300 text-plasma-800'
                          : 'bg-white border-journal-rule hover:border-plasma-300 text-journal-body hover:text-plasma-800'
                      }`}
                    >
                      {apaCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-plasma-700" aria-hidden="true" />
                          <span>Copied APA</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy APA</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Honors, Grants & Distinctions */}
        {honors.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center gap-2.5 mb-5">
              <Award className="w-4 h-4 text-plasma-700" aria-hidden="true" />
              <h3 className="font-serif text-[1.5rem] font-medium text-journal-ink">
                Honors, Grants &amp; Distinctions
              </h3>
            </div>

            <div className="border-t border-journal-rule divide-y divide-journal-rule">
              {honors.map((honor) => (
                <div
                  key={`${honor.date}-${honor.title}`}
                  className="py-4 grid grid-cols-1 md:grid-cols-[120px_minmax(0,1fr)] gap-1.5 md:gap-6 items-baseline"
                >
                  <span className="font-mono text-[11.5px] font-medium text-plasma-700 tabular-nums">
                    {honor.date}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      {honor.badge && (
                        <span
                          className="inline-flex items-center text-[13.5px] leading-none tracking-[0.04em] select-none"
                          aria-hidden="true"
                        >
                          {honor.badge}
                        </span>
                      )}
                      <span className="font-medium text-[14.5px] text-journal-ink">
                        {honor.url && !honor.linkText ? (
                          <a
                            href={honor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-inherit hover:underline decoration-current/45 underline-offset-2 transition-opacity hover:opacity-85"
                          >
                            {honor.title}
                            <ExternalLink
                              className="inline-block w-3 h-3 ml-1 -mt-0.5 align-middle opacity-70"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          renderHonorLinkedText(honor.title, honor.url, honor.linkText)
                        )}
                      </span>
                      <span className="text-[13px] text-journal-muted">
                        {renderHonorLinkedText(honor.org, honor.url, honor.linkText)}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.6] text-journal-body max-w-[78ch]">
                      {honor.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
