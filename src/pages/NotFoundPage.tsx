import { ArrowLeft } from 'lucide-react';
import { Link, usePageMeta } from '../lib/router';

export function NotFoundPage() {
  usePageMeta(
    'Page Not Found — TokenCost',
    'The page you are looking for could not be found. Return to the LLM API Cost Calculator home page.'
  );

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 sm:px-6 text-center">
        <p className="font-mono text-sm font-medium text-[#1D4ED8]">404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0F19]">
          Page not found
        </h1>
        <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
          That link does not match any page on TokenCost. Head back home to use the calculator or
          browse our pricing guides.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center rounded-xl border border-[#D1D5DB] bg-white px-6 py-3 text-sm font-semibold text-[#0B0F19] hover:bg-[#F7F8FA] transition-colors whitespace-nowrap"
          >
            Browse blog
          </Link>
        </div>
      </div>
    </div>
  );
}
