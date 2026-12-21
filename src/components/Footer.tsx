import { Link, useRouter } from '../lib/router';

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export function Footer() {
  const { navigateToCalculator } = useRouter();

  return (
    <footer className="bg-white border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <Link
              to="/"
              className="text-base font-bold tracking-tight text-[#0B0F19]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              TokenCost
            </Link>
            <p className="text-xs text-[#6B7280] max-w-md leading-relaxed">
              Client-side LLM API cost calculator. All model prices are editable estimates—always
              verify current rates directly with each provider.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#4B5563]">
            <button
              type="button"
              onClick={navigateToCalculator}
              className="hover:text-[#0B0F19] transition-colors cursor-pointer whitespace-nowrap"
            >
              Calculator
            </button>
            <Link to="/blog" className="hover:text-[#0B0F19] transition-colors whitespace-nowrap">
              Blog
            </Link>
            <Link to="/about" className="hover:text-[#0B0F19] transition-colors whitespace-nowrap">
              About
            </Link>
            <Link to="/privacy" className="hover:text-[#0B0F19] transition-colors whitespace-nowrap">
              Privacy
            </Link>
            <Link to="/contact" className="hover:text-[#0B0F19] transition-colors whitespace-nowrap">
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B7280]">
          <p>© {new Date().getFullYear()} TokenCost. All calculations run locally in your browser.</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-[#0B0F19] underline underline-offset-4 transition-colors break-all"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
}
