import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';

function BrandMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill="#1D4ED8" />
      <rect x="7" y="18" width="4.5" height="7" rx="1.2" fill="#FFFFFF" fillOpacity="0.65" />
      <rect x="13.75" y="12" width="4.5" height="13" rx="1.2" fill="#FFFFFF" fillOpacity="0.85" />
      <rect x="20.5" y="7" width="4.5" height="18" rx="1.2" fill="#FFFFFF" />
    </svg>
  );
}

export function Navbar() {
  const { pathname, navigateToCalculator } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/blog') return pathname === '/blog' || pathname.startsWith('/blog/');
    return pathname === path;
  };

  const handleCalcClick = () => {
    setMobileOpen(false);
    navigateToCalculator();
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0B0F19] whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <BrandMark />
          TokenCost
        </Link>

        {/* Zone 2: Desktop nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={navigateToCalculator}
            className="text-[#4B5563] hover:text-[#0B0F19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Calculator
          </button>
          <Link
            to="/blog"
            className={`hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isActive('/blog') ? 'text-[#0B0F19] font-semibold' : 'text-[#4B5563] hover:text-[#0B0F19]'
            }`}
          >
            Blog
          </Link>
          <Link
            to="/about"
            className={`hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isActive('/about') ? 'text-[#0B0F19] font-semibold' : 'text-[#4B5563] hover:text-[#0B0F19]'
            }`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isActive('/contact') ? 'text-[#0B0F19] font-semibold' : 'text-[#4B5563] hover:text-[#0B0F19]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={navigateToCalculator}
            className="hidden md:inline-flex items-center rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Estimate cost
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#0B0F19] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-b border-[#E5E7EB] bg-white px-4 py-4 space-y-1 shadow-lg"
        >
          <button
            type="button"
            onClick={handleCalcClick}
            className="block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B0F19] hover:bg-[#F7F8FA] cursor-pointer"
          >
            Calculator
          </button>
          <Link
            to="/blog"
            onClick={() => setMobileOpen(false)}
            className={`block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[#F7F8FA] ${
              isActive('/blog') ? 'text-[#1D4ED8] bg-[#EFF6FF]/60' : 'text-[#0B0F19]'
            }`}
          >
            Blog
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className={`block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[#F7F8FA] ${
              isActive('/about') ? 'text-[#1D4ED8] bg-[#EFF6FF]/60' : 'text-[#0B0F19]'
            }`}
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className={`block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[#F7F8FA] ${
              isActive('/contact') ? 'text-[#1D4ED8] bg-[#EFF6FF]/60' : 'text-[#0B0F19]'
            }`}
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
