import { usePageMeta } from '../lib/router';

interface PrivacyPageProps {
  consentStatus: 'accepted' | 'declined' | null;
  onResetConsent: () => void;
}

export function PrivacyPage({ consentStatus, onResetConsent }: PrivacyPageProps) {
  usePageMeta(
    'Privacy Policy — TokenCost LLM API Cost Calculator',
    'Privacy policy explaining client-side-only calculations, local storage cookie consent, Google AdSense advertising cookies, opt-out options, and zero data retention.'
  );

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header>
          <p className="text-sm font-medium text-[#1D4ED8]">Last updated: December 2026</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0F19]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-lg text-[#4B5563] leading-relaxed">
            TokenCost is built to keep your workload estimates completely private. This policy
            explains how calculations run, how cookies and future advertising services work, and
            how to control your preferences.
          </p>
        </header>

        <div className="mt-12 space-y-10 text-base text-[#374151] leading-[1.75]">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Client-side-only processing
            </h2>
            <p>
              Every calculation in the LLM API Cost Calculator executes strictly inside your web
              browser. Your traffic assumptions, token counts, caching percentages, and custom
              edited pricing rates never leave your device and are never transmitted to any
              server, database, or third-party AI API.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Data retention
            </h2>
            <p>
              We collect and retain <strong>no personal data</strong> on any backend server—there
              is no backend server, no account system, and no form storage. The only value saved
              in your browser&apos;s local storage is your cookie consent choice
              (<code className="font-mono text-sm bg-[#F3F4F6] px-1.5 py-0.5 rounded">accepted</code>{' '}
              or{' '}
              <code className="font-mono text-sm bg-[#F3F4F6] px-1.5 py-0.5 rounded">declined</code>)
              so the consent banner does not reappear on every visit.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Cookies and Google AdSense
            </h2>
            <p>
              This website is prepared to display advertising through Google AdSense in the
              future. Advertising scripts are not currently loaded on this site, but when enabled:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based on a
                user&apos;s prior visits to this website or other websites on the internet.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to
                users based on their visit to this site and/or other sites on the internet.
              </li>
              <li>
                Cookies may store non-personal technical identifiers used for ad delivery,
                frequency capping, fraud prevention, and measurement.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Personalized ads and how to opt out
            </h2>
            <p>
              You can opt out of personalized advertising served by Google at any time by
              visiting{' '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
              >
                Google Ads Settings
              </a>
              .
            </p>
            <p>
              You can also opt out of a third-party vendor&apos;s use of cookies for personalized
              advertising by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
              >
                aboutads.info
              </a>
              . In addition, your browser settings let you block or delete cookies entirely.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Your cookie consent choice
            </h2>
            <p>
              When you visit TokenCost for the first time, a banner asks whether you accept or
              decline optional cookies. You can update that choice at any time below.
            </p>
            <div className="mt-4 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm">
                <span className="text-[#4B5563]">Current preference: </span>
                <span className="font-semibold text-[#0B0F19]">
                  {consentStatus === 'accepted'
                    ? 'Accepted'
                    : consentStatus === 'declined'
                    ? 'Declined'
                    : 'Not set yet'}
                </span>
              </div>
              <button
                type="button"
                onClick={onResetConsent}
                className="rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#0B0F19] hover:bg-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Change cookie preference
              </button>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Third-party links
            </h2>
            <p>
              Our site links to external resources such as Google Ads Settings and aboutads.info.
              We do not control the privacy practices of external websites and encourage you to
              review their respective policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Contact
            </h2>
            <p>
              If you have any questions about this Privacy Policy, email{' '}
              <a
                href="mailto:m.huzaifa1abid@gmail.com"
                className="font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
              >
                m.huzaifa1abid@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
