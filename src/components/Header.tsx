import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Calculator', path: '/' },
  { label: 'Guides', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleNavClick = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const handlePrimaryClick = () => {
    setMobileOpen(false);
    if (currentPath === '/') {
      const target = document.getElementById('calculator-workspace');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6EC] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick('/', e)}
          className="font-display text-xl font-semibold tracking-tight text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] rounded-sm"
        >
          Fraction Calculator
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(item.path, e)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] rounded-sm ${
                  active
                    ? 'text-[#1E40AF] underline underline-offset-8 decoration-2 decoration-[#1E40AF]'
                    : 'text-[#4B5563] hover:text-[#111827] hover:underline underline-offset-8 decoration-[#CBD5E1]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#1E40AF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D358F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] cursor-pointer"
          >
            Open Tool
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-[#E2E6EC] p-2 text-[#111827] hover:bg-[#F1F3F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#E2E6EC] bg-[#FFFFFF] px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(item.path, e)}
                aria-current={active ? 'page' : undefined}
                className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                  active
                    ? 'bg-[#F1F3F7] text-[#1E40AF]'
                    : 'text-[#374151] hover:bg-[#F1F3F7] hover:text-[#111827]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="w-full rounded-md bg-[#1E40AF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D358F]"
            >
              Open Calculator
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
