import { useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { Calculator, type CalculatorMode } from '../components/Calculator';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { ALL_ARTICLES } from '../data/articles';
import { HOME_FAQS } from '../data/faqs';

interface HomePageProps {
  calculatorMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
  onNavigate: (path: string) => void;
}

const RELATED_TOOLS: { mode: CalculatorMode; title: string; description: string }[] = [
  {
    mode: 'calculate',
    title: 'Fraction Arithmetic',
    description: 'Add, subtract, multiply, or divide proper, improper, and mixed numbers with full LCD working.',
  },
  {
    mode: 'simplify',
    title: 'Simplify Fractions',
    description: 'Reduce any fraction or mixed number to lowest terms using the Euclidean GCD algorithm.',
  },
  {
    mode: 'decimal',
    title: 'Decimal to Fraction',
    description: 'Convert terminating decimals like 0.75 or 1.375 into exact reduced fractions and percentages.',
  },
  {
    mode: 'compare',
    title: 'Compare Fractions',
    description: 'See which fraction is greater using common denominators, cross-multiplication, and aligned bars.',
  },
];

const RECOMMENDED_RESOURCES = [
  {
    title: 'Scientific Calculator Reference Guide',
    summary: 'Placeholder link for an optional study workbook or pocket scientific calculator.',
  },
  {
    title: 'Printable Fraction Strip Practice Pack',
    summary: 'Placeholder link for classroom fraction strip kits or visual learning worksheets.',
  },
  {
    title: 'Pre-Algebra Fundamentals Workbook',
    summary: 'Placeholder link for structured self-study exercises covering ratios and decimals.',
  },
];

export function HomePage({ calculatorMode, onModeChange, onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const openModeAndScroll = (mode: CalculatorMode) => {
    onModeChange(mode);
    const el = document.getElementById('calculator-workspace');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLink = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 space-y-14">
      {/* Hero + Core Tool Above the Fold */}
      <div className="space-y-6">
        <div className="max-w-3xl space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#111827] leading-[1.12]">
            Fraction Calculator
          </h1>
          <p className="text-base sm:text-[17px] leading-relaxed text-[#4B5563]">
            Add, subtract, multiply, divide, simplify, compare, and convert decimals to fractions. Supports mixed
            numbers with exact step-by-step working and proportional fraction bars.
          </p>
        </div>

        <Calculator initialMode={calculatorMode} onModeChange={onModeChange} />
      </div>

      {/* Advertisement Placeholder */}
      <AdPlaceholder />

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2 id="how-it-works-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
            How it works
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#4B5563]">
            Every calculation runs locally in your browser using exact integer arithmetic, avoiding floating-point
            rounding errors.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-[#E2E6EC] pt-6">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#1E40AF]">01</span>
            <h3 className="font-display text-lg font-semibold text-[#111827]">Enter whole numbers or fractions</h3>
            <p className="text-sm leading-relaxed text-[#4B5563]">
              Fill in the optional whole box for mixed numbers like 2 1/4, or leave it blank for proper and improper
              fractions. Zero denominators are caught immediately.
            </p>
          </div>
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#1E40AF]">02</span>
            <h3 className="font-display text-lg font-semibold text-[#111827]">Choose an operation or mode</h3>
            <p className="text-sm leading-relaxed text-[#4B5563]">
              Switch between arithmetic (+, −, ×, ÷), GCD simplification, decimal-to-fraction conversion, and
              side-by-side comparison at any time.
            </p>
          </div>
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#1E40AF]">03</span>
            <h3 className="font-display text-lg font-semibold text-[#111827]">Review every step visually</h3>
            <p className="text-sm leading-relaxed text-[#4B5563]">
              Read the simplified fraction, mixed number, decimal, percentage, exact LCD/GCD derivations, and
              proportionally scaled fraction bars. Copy or save results locally.
            </p>
          </div>
        </div>
      </section>

      {/* Related Tools / Modes */}
      <section aria-labelledby="related-tools-heading" className="space-y-6">
        <h2 id="related-tools-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
          Related fraction tools
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_TOOLS.map((tool) => {
            const isCurrent = calculatorMode === tool.mode;
            return (
              <button
                key={tool.mode}
                type="button"
                onClick={() => openModeAndScroll(tool.mode)}
                className={`group flex flex-col justify-between rounded-lg border p-5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                  isCurrent
                    ? 'border-[#1E40AF] bg-white'
                    : 'border-[#E2E6EC] bg-white hover:border-[#94A3B8]'
                }`}
              >
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-[#111827] group-hover:text-[#1E40AF] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5563]">{tool.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF]">
                  {isCurrent ? 'Active tool' : 'Switch to tool'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recommended Disclosure Placeholder */}
      <section
        aria-labelledby="recommended-heading"
        className="rounded-xl border border-[#E2E6EC] bg-white p-6 sm:p-7 space-y-5"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="recommended-heading" className="font-display text-xl font-semibold text-[#111827]">
            Recommended learning resources
          </h2>
          <span className="text-xs text-[#6B7280]">
            Disclosure placeholder: links below may become affiliate links (rel="nofollow sponsored")
          </span>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 border-t border-[#E2E6EC] pt-5">
          {RECOMMENDED_RESOURCES.map((item) => (
            <div key={item.title} className="space-y-1.5">
              <a
                href="#"
                rel="nofollow sponsored"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline underline-offset-2"
              >
                {item.title}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs leading-relaxed text-[#6B7280]">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Guides Preview */}
      <section aria-labelledby="guides-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="guides-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
              Fraction guides &amp; tutorials
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#4B5563]">
              Ten plain-English guides with worked examples covering operations, simplification, and everyday use.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => handleLink('/blog', e)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            View all 10 guides
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 border-t border-[#E2E6EC] pt-6">
          {ALL_ARTICLES.slice(0, 4).map((article) => (
            <article key={article.slug} className="space-y-1.5 pb-5 border-b border-[#E2E6EC]">
              <p className="text-xs text-[#6B7280]">
                {article.category} <span aria-hidden="true">·</span> {article.readTime}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#111827]">
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => handleLink(`/blog/${article.slug}`, e)}
                  className="hover:text-[#1E40AF] transition-colors"
                >
                  {article.title}
                </a>
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5563]">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section aria-labelledby="faq-heading" className="space-y-6 max-w-3xl">
        <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-[#E2E6EC] border-y border-[#E2E6EC]">
          {HOME_FAQS.map((faq, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium text-[#111827] hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold">{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <p className="pb-4 text-sm leading-relaxed text-[#4B5563] pr-6">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
