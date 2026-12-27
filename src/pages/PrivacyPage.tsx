import { CONTACT_EMAIL, SITE_ORIGIN } from '../lib/seo';

interface PrivacyPageProps {
  onOpenCookieSettings: () => void;
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onOpenCookieSettings, onNavigate }: PrivacyPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-3 border-b border-[#E2E6EC] pb-7">
        <p className="text-xs text-[#6B7280]">Last updated: December 27, 2026</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
          Privacy Policy
        </h1>
        <p className="text-base leading-relaxed text-[#4B5563]">
          How Fraction Calculator (<span className="font-mono text-sm">{SITE_ORIGIN}</span>) handles local browser
          storage, cookies, and placeholder advertising slots.
        </p>
      </header>

      <div className="space-y-7 text-[15px] sm:text-[16px] leading-[1.72] text-[#374151]">
        <section className="space-y-2.5">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">1. No account or server data collection</h2>
          <p>
            Fraction Calculator operates entirely client-side inside your web browser. We do not require registration,
            do not collect names or passwords, and do not transmit the fractions or decimals you enter to any backend
            server or third-party API.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">2. Browser localStorage usage</h2>
          <p>
            To make the site convenient across visits, we use your browser’s <span className="font-mono text-sm">localStorage</span>{' '}
            for two limited purposes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 marker:text-[#1E40AF]">
            <li>
              <strong>Recent calculation history</strong> (<span className="font-mono text-xs">fc_calculation_history_v1</span>):
              stores up to your 15 most recent saved calculations locally so you can reload them. You can remove
              individual items or clear the entire list directly inside the calculator.
            </li>
            <li>
              <strong>Cookie consent preference</strong> (<span className="font-mono text-xs">fc_cookie_consent_v1</span>):
              remembers whether you clicked Accept or Reject on the consent banner so the banner does not repeatedly
              interrupt your session.
            </li>
          </ul>
          <p>
            This data stays exclusively on your device and can be wiped at any time via your browser’s site data
            settings.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">3. Cookies and consent choices</h2>
          <p>
            Currently, Fraction Calculator does not drop advertising or behavioral tracking cookies. The consent banner
            is provided so you can record your preference in advance. You can review or reset your choice at any time
            below or via the Cookie Preferences link in the footer.
          </p>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="mt-1 inline-flex items-center rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F7] cursor-pointer"
          >
            Update cookie preference
          </button>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">4. Advertising placeholders (Google AdSense)</h2>
          <p>
            Some pages display dashed layout boxes labelled <em>Advertisement</em>. These are strictly static layout
            placeholders reserved for potential future display advertising such as Google AdSense. No live ad scripts,
            publisher IDs, or tracking pixels are loaded in this version of the website. If third-party advertising is
            ever enabled in the future, this Privacy Policy and the cookie consent flow will be updated beforehand to
            reflect any cookies or identifiers used by advertising partners (including how to opt out of personalized
            ads).
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">5. Recommended resource links</h2>
          <p>
            The home page contains a clearly marked disclosure placeholder for recommended learning resources using
            placeholder <span className="font-mono text-xs">rel=&quot;nofollow sponsored&quot;</span> links. Those links
            do not currently point to external merchants or collect affiliate tracking data.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">6. Contact regarding privacy</h2>
          <p>
            If you have questions about this policy or wish to reach the site operator, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#1E40AF] hover:underline">
              {CONTACT_EMAIL}
            </a>{' '}
            or visit the{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="font-medium text-[#1E40AF] hover:underline"
            >
              Contact page
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
