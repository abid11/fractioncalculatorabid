import { ArrowRight } from 'lucide-react';
import { SITE_ORIGIN } from '../lib/seo';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleLink = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <header className="space-y-3 border-b border-[#E2E6EC] pb-7">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
          About Fraction Calculator
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#4B5563]">
          A straightforward, browser-based math utility built to make fractions clear, verifiable, and fast to work with.
        </p>
      </header>

      <div className="space-y-6 text-[16px] leading-[1.72] text-[#374151]">
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">Why this tool exists</h2>
          <p>
            Many online calculators display a single number and leave out the reasoning. When you are checking homework,
            scaling a recipe, or verifying measurements, seeing <em>how</em> a result was reached matters just as much
            as the final answer. Fraction Calculator (<a href={`${SITE_ORIGIN}/`} className="text-[#1E40AF] hover:underline">fractioncalculatorabid.vercel.app</a>)
            was built to pair exact fraction arithmetic with plain-English step-by-step explanations and proportional
            fraction bars on one clean page.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">How calculations stay accurate</h2>
          <p>
            Standard floating-point math inside computers introduces subtle rounding errors on values like 1/3 or 1/10.
            This calculator performs every addition, subtraction, multiplication, division, simplification, and
            comparison using exact integer (<span className="font-mono text-sm">BigInt</span>) rational arithmetic.
            Denominators are reduced using the Euclidean greatest common divisor (GCD) algorithm, and zero denominators
            are caught before any operation runs.
          </p>
          <p>
            Decimal outputs display exact digits whenever a fraction terminates, or round cleanly to six decimal places
            with an ellipsis when a fraction repeats.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">No accounts, no backend, no clutter</h2>
          <p>
            Every calculation executes entirely inside your browser. There is no sign-up wall, no server database, and
            no external API key required. Your recent calculation history and cookie banner selection are kept strictly
            in your device’s local storage and can be cleared whenever you choose.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#111827]">Editorial guides</h2>
          <p>
            Alongside the interactive calculator, the site publishes ten detailed reference articles covering unlike
            denominators, multiplying and dividing fractions, simplifying with GCD, mixed numbers, decimal conversions,
            comparisons, cooking measurements, equivalent fractions, subtracting with borrowing, and common mistakes.
          </p>
        </section>

        <div className="flex flex-wrap items-center gap-4 border-t border-[#E2E6EC] pt-6">
          <a
            href="/"
            onClick={(e) => handleLink('/', e)}
            className="inline-flex items-center gap-2 rounded-md bg-[#1E40AF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D358F]"
          >
            Open the calculator
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="/blog"
            onClick={(e) => handleLink('/blog', e)}
            className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F1F3F7]"
          >
            Browse all 10 guides
          </a>
        </div>
      </div>
    </div>
  );
}
