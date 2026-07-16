const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l6.5 8L4 20h2l5.5-6.8L16 20h4l-6.8-8.4L20 4h-2l-5.2 6.4L9 4H4z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <p className="text-[var(--foreground)] font-[family-name:var(--font-sora)] font-bold text-lg tracking-tight mb-2">
              [Etrix Info]
            </p>
            <p className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-sm leading-relaxed max-w-[280px]">
              Web development, creative production, connected hardware, and digital strategy — all under one roof.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-4">
              Quick links
            </p>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-sm hover:text-[var(--foreground)] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-4">
              Follow us
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-[var(--foreground-body)] hover:text-[var(--foreground)] transition-colors duration-200"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-[var(--foreground-body)] hover:text-[var(--foreground)] transition-colors duration-200"
              >
                <LinkedInIcon />
              </a>
              <a
                href="#"
                aria-label="X (formerly Twitter)"
                className="text-[var(--foreground-body)] hover:text-[var(--foreground)] transition-colors duration-200"
              >
                <XIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-[var(--border-light)]">
          <p className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-xs">
            © 2025 All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
