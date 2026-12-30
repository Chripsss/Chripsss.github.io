import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Github, Mail, Menu, X } from 'lucide-react';

export interface NavbarProps {
  name?: string;
  email?: string;
  githubUrl?: string;
}

const NAV_ITEMS = [
  { label: 'Research', targetId: 'section-research' },
  { label: 'Simulations', targetId: 'section-simulations' },
  { label: 'Coding', targetId: 'section-coding' },
  { label: 'CAD', targetId: 'section-cad' },
  { label: 'Publications', targetId: 'section-publications' },
  { label: 'Leadership', targetId: 'section-leadership' },
  { label: 'About', targetId: 'section-about' },
];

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

export function Navbar({
  name = 'Christian A. Keintjem',
  email = 'christian.keintjem04@gmail.com',
  githubUrl = 'https://github.com/Chripsss',
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleBrandClick = () => {
    setMenuOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      window.scrollTo({ top: 0 });
    }
  };

  const handleSectionJump = (targetId: string) => {
    setMenuOpen(false);
    if (isHome) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate(`/#${targetId}`);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextSafe(email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* 2px RF-Plasma Purple Top Journal Rule */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-plasma-700 via-plasma-500 to-plasma-300"
        aria-hidden="true"
      />

      <nav
        aria-label="Primary navigation"
        className="bg-journal-nav/95 backdrop-blur-md border-b border-white/[0.08]"
      >
        <div className="max-w-editorial mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Masthead */}
          <button
            type="button"
            onClick={handleBrandClick}
            className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-plasma-400 rounded-sm py-1"
          >
            <span
              className="inline-block w-2 h-2 rounded-full bg-plasma-400 group-hover:bg-plasma-300 transition-colors"
              aria-hidden="true"
            />
            <span className="font-serif text-[1.18rem] sm:text-[1.25rem] font-medium tracking-[-0.01em] text-white group-hover:text-plasma-100 transition-colors">
              {name}
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => handleSectionJump(item.targetId)}
                className="px-3 py-2 text-[13.5px] font-medium text-white/75 hover:text-white transition-colors rounded-sm"
              >
                {item.label}
              </button>
            ))}

            <span className="w-[1px] h-4 bg-white/15 mx-2" aria-hidden="true" />

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium text-white/85 hover:text-white border border-white/15 hover:border-plasma-400/60 bg-white/[0.03] hover:bg-plasma-700/20 rounded-sm transition-all"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              title={`Copy ${email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium text-plasma-200 hover:text-white border border-plasma-400/35 hover:border-plasma-300/70 bg-plasma-700/20 hover:bg-plasma-700/40 rounded-sm transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-plasma-300" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Email</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2 text-white/80 hover:text-white border border-white/15 rounded-sm transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-white/[0.08] bg-journal-obsidian px-6 py-4 space-y-1 animate-editorial-in"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => handleSectionJump(item.targetId)}
                className="w-full text-left px-2 py-2.5 text-[15px] font-medium text-white/85 hover:text-plasma-300 border-b border-white/[0.05] transition-colors"
              >
                {item.label}
              </button>
            ))}

            <div className="pt-3 flex flex-wrap gap-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-white/90 border border-white/15 rounded-sm bg-white/[0.04]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-plasma-200 border border-plasma-400/40 rounded-sm bg-plasma-700/20"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-plasma-300" aria-hidden="true" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
