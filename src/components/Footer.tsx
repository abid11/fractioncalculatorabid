import { CONTACT_EMAIL, SITE_ORIGIN } from '../lib/seo';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const handleLink = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="mt-16 border-t border-[#E2E6EC] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <a
              href="/"
              onClick={(e) => handleLink('/', e)}
              className="font-display text-xl font-semibold text-[#111827] hover:text-[#1E40AF] transition-colors"
            >
              Fraction Calculator
            </a>
            <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
              A free, browser-based math tool for adding, subtracting, multiplying, dividing, simplifying,
              comparing, and converting fractions with exact step-by-step explanations and proportional
              fraction bars.
            </p>
            <p className="text-xs text-[#6B7280]">
              Canonical site:{' '}
              <a
                href={`${SITE_ORIGIN}/`}
                className="underline decoration-[#CBD5E1] underline-offset-2 hover:text-[#111827]"
              >
                fractioncalculatorabid.vercel.app
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#111827] font-sans">Calculator &amp; Guides</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <a href="/" onClick={(e) => handleLink('/', e)} className="hover:text-[#1E40AF] transition-colors">
                  Fraction Calculator
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleLink('/blog', e)} className="hover:text-[#1E40AF] transition-colors">
                  All 10 Fraction Guides
                </a>
              </li>
              <li>
                <a
                  href="/blog/how-to-add-fractions-with-different-denominators"
                  onClick={(e) => handleLink('/blog/how-to-add-fractions-with-different-denominators', e)}
                  className="hover:text-[#1E40AF] transition-colors"
                >
                  Adding Fractions
                </a>
              </li>
              <li>
                <a
                  href="/blog/how-to-convert-decimals-to-fractions"
                  onClick={(e) => handleLink('/blog/how-to-convert-decimals-to-fractions', e)}
                  className="hover:text-[#1E40AF] transition-colors"
                >
                  Decimals to Fractions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#111827] font-sans">Information</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <a href="/about" onClick={(e) => handleLink('/about', e)} className="hover:text-[#1E40AF] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleLink('/privacy', e)} className="hover:text-[#1E40AF] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink('/contact', e)} className="hover:text-[#1E40AF] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="hover:text-[#1E40AF] transition-colors cursor-pointer text-left"
                >
                  Cookie Preferences
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#1E40AF] transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E2E6EC] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Fraction Calculator. Runs entirely in your browser with no account required.</p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" className="hover:text-[#111827]">
              Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a href="/robots.txt" className="hover:text-[#111827]">
              Robots
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
