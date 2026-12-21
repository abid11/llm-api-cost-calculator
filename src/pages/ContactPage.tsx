import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { usePageMeta } from '../lib/router';

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export function ContactPage() {
  usePageMeta(
    'Contact — TokenCost LLM API Cost Calculator',
    'Get in touch with TokenCost to report outdated model pricing, suggest features, or ask questions about the LLM API Cost Calculator.'
  );

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0F19]">
            Contact
          </h1>
          <p className="mt-4 text-lg text-[#4B5563] leading-relaxed">
            Spotted an outdated rate, a calculation bug, or a model you would like added? Send an
            email directly—no ticketing portals or dead contact forms.
          </p>
        </header>

        <div className="mt-10 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#6B7280]">Direct email</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-1 inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0B0F19] hover:text-[#1D4ED8] transition-colors break-all"
            >
              <Mail className="w-5 h-5 text-[#1D4ED8] shrink-0" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=TokenCost%20Inquiry`}
              className="inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
            >
              Send email
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-medium text-[#0B0F19] hover:bg-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy address
                </>
              )}
            </button>
          </div>
        </div>

        <section className="mt-12 space-y-5 text-base text-[#374151] leading-[1.75]">
          <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
            Helpful details to include
          </h2>
          <p>
            To help keep updates quick and accurate, consider including the following when you
            write in:
          </p>
          <ul className="list-disc pl-6 space-y-2.5">
            <li>
              <strong>Pricing corrections:</strong> the exact model name, provider, updated input /
              cached / output rates per 1M tokens, and a link to the official pricing page.
            </li>
            <li>
              <strong>New model requests:</strong> the model name, provider or hosted inference
              platform, and why it would be useful to compare.
            </li>
            <li>
              <strong>Bug reports:</strong> the browser you used, the inputs you entered, and what
              output looked unexpected (you can paste the summary from the Copy results button).
            </li>
            <li>
              <strong>Privacy or general questions:</strong> a brief note describing your question
              or request.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
