import { useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold-400/15 bg-[#121612]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#home"
          className="flex items-center gap-3 font-display text-sm font-bold tracking-wider text-silver-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-400/40 bg-gradient-to-br from-gold-400/25 to-jade-500/20 font-mono text-xs text-gold-200">
            KA
          </span>
          <span className="hidden sm:inline tracking-tight">KAIVALYA AJMIRE</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${
                  active
                    ? 'bg-gold-400 text-[#121612] font-semibold'
                    : 'text-silver-300 hover:bg-gold-400/15 hover:text-gold-200'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="rounded-full border border-gold-400/25 p-2 text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="rounded-full border border-gold-400/25 p-2 text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-full border border-gold-400/25 p-2 text-silver-100 transition hover:border-gold-300 lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-gold-400/15 bg-[#151a15] px-5 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl border px-3 py-2 font-mono text-xs uppercase tracking-wider transition ${
                  activeSection === item.id
                    ? 'border-gold-400 bg-gold-400 text-[#121612] font-semibold'
                    : 'border-gold-400/15 text-silver-200 hover:border-gold-400/40 hover:text-gold-200'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
