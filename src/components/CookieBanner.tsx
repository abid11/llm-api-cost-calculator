import { Link } from '../lib/router';

interface CookieBannerProps {
  onAccept: () => void;
  onDecline: () => void;
}

export function CookieBanner({ onAccept, onDecline }: CookieBannerProps) {
  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-0 inset-x-0 z-50 border-t border-[#E5E7EB] bg-white/98 backdrop-blur-sm shadow-[0_-4px_20px_rgba(11,15,25,0.06)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#374151] leading-snug">
          We use minimal local storage to remember your choice and may use advertising cookies in
          the future.{' '}
          <Link
            to="/privacy"
            className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1E40AF] whitespace-nowrap"
          >
            Privacy Policy
          </Link>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDecline}
            className="flex-1 sm:flex-none rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B0F19] hover:bg-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="flex-1 sm:flex-none rounded-lg bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
