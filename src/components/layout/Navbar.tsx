'use client';

import { useState, useEffect, useCallback } from 'react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-[border-color,box-shadow] duration-300 ${scrolled
          ? 'border-b border-[var(--border)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
          : 'border-b border-transparent'
          }`}
      >
        <div className="section-container flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a
            href="#hero"
            className="text-[var(--foreground)] font-[family-name:var(--font-sora)] font-bold text-xl tracking-tight"
          >
            [Etrix Info]
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-[0.9375rem] font-medium hover:text-[var(--foreground)] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary">
              Start a project
            </a>
          </div>

          {/* Hamburger button */}
          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            <div className="w-6 flex flex-col gap-[5px]">
              <span
                className={`block h-[2px] bg-[var(--foreground)] transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''
                  }`}
              />
              <span
                className={`block h-[2px] bg-[var(--foreground)] transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''
                  }`}
              />
              <span
                className={`block h-[2px] bg-[var(--foreground)] transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''
                  }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 lg:hidden ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 right-0 z-45 w-[min(320px,85vw)] h-full bg-white shadow-[-4px_0_20px_rgba(0,0,0,0.08)] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col pt-24 px-8 gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobile}
              className="block py-3 text-[var(--foreground)] font-[family-name:var(--font-sora)] text-lg font-semibold hover:text-[var(--accent)] transition-colors duration-200 border-b border-[var(--border-light)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMobile}
            className="btn-primary mt-6 text-center"
          >
            Start a project
          </a>
        </div>
      </div>
    </>
  );
}
