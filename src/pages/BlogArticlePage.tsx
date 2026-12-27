import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Calculator as CalcIcon } from 'lucide-react';
import { type BlogArticle, getArticleBySlug } from '../data/articles';
import { type CalculatorMode } from '../components/Calculator';
import { AdPlaceholder } from '../components/AdPlaceholder';

interface BlogArticlePageProps {
  article: BlogArticle;
  onNavigate: (path: string) => void;
  onOpenCalculatorMode: (mode: CalculatorMode) => void;
}

export function BlogArticlePage({
  article,
  onNavigate,
  onOpenCalculatorMode,
}: BlogArticlePageProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.slug]);

  const handleLink = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  const related = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is BlogArticle => Boolean(item));

  return (
    <>
      {/* Subtle reading progress bar */}
      <div className="fixed inset-x-0 top-16 z-30 h-[2px] bg-transparent pointer-events-none" aria-hidden="true">
        <div
          className="h-full bg-[#1E40AF] transition-transform duration-100 origin-left"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#6B7280] flex flex-wrap items-center gap-2">
          <a href="/" onClick={(e) => handleLink('/', e)} className="hover:text-[#111827]">
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a href="/blog" onClick={(e) => handleLink('/blog', e)} className="hover:text-[#111827]">
            Guides
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#374151] truncate max-w-[260px] sm:max-w-none">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="max-w-2xl space-y-4 border-b border-[#E2E6EC] pb-7">
          <p className="text-xs text-[#6B7280]">
            {article.category} <span aria-hidden="true">·</span> Published {article.datePublished}{' '}
            <span aria-hidden="true">·</span> {article.readTime}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] leading-[1.16]">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#4B5563]">{article.excerpt}</p>
        </header>

        {/* Body Layout */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
          <div className="max-w-[68ch] space-y-8 text-[16px] leading-[1.72] text-[#374151]">
            <div className="space-y-4">
              {article.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {article.sections.map((section, sIdx) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#111827] leading-snug pt-2">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
                {section.bulletPoints && (
                  <ul className="space-y-2 pl-5 list-disc marker:text-[#1E40AF]">
                    {section.bulletPoints.map((point) => (
                      <li key={point} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {section.example && (
                  <div className="rounded-lg border border-[#E2E6EC] bg-white p-5 space-y-3 my-5">
                    <h3 className="font-display text-lg font-semibold text-[#111827]">
                      {section.example.title}
                    </h3>
                    <p className="text-sm font-medium text-[#4B5563]">{section.example.problem}</p>
                    <ol className="space-y-2 text-sm font-mono tabular-nums text-[#111827] list-decimal pl-5">
                      {section.example.steps.map((step) => (
                        <li key={step} className="font-sans text-sm leading-relaxed text-[#374151]">
                          {step}
                        </li>
                      ))}
                    </ol>
                    <div className="border-t border-[#E2E6EC] pt-3 text-sm font-semibold text-[#0F766E]">
                      Answer: <span className="font-mono tabular-nums">{section.example.answer}</span>
                    </div>
                  </div>
                )}

                {sIdx === 1 && <AdPlaceholder compact className="my-6" />}
              </section>
            ))}

            {/* Inline CTA back to matching calculator mode */}
            <div className="rounded-xl border border-[#CBD5E1] bg-[#F1F3F7]/70 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#111827]">Ready to practice this yourself?</p>
                <p className="text-xs text-[#4B5563]">
                  Open the interactive calculator with step-by-step derivations and visual fraction bars.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCalculatorMode(article.calculatorMode)}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E40AF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D358F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalcIcon className="h-4 w-4" aria-hidden="true" />
                {article.calculatorLabel}
              </button>
            </div>

            <div className="pt-2">
              <a
                href="/blog"
                onClick={(e) => handleLink('/blog', e)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#1E40AF]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to all guides
              </a>
            </div>
          </div>

          {/* Right sidebar: Quick contents & Related */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-2.5 border-t border-[#E2E6EC] pt-4 lg:border-t-0 lg:pt-0">
              <p className="text-xs font-semibold text-[#111827]">In this guide</p>
              <ul className="space-y-2 text-xs leading-relaxed text-[#4B5563]">
                {article.sections.map((s) => (
                  <li key={s.heading}>{s.heading}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E2E6EC] pt-4 space-y-2.5">
              <p className="text-xs font-semibold text-[#111827]">Related tool</p>
              <button
                type="button"
                onClick={() => onOpenCalculatorMode(article.calculatorMode)}
                className="w-full rounded-md border border-[#1E40AF] bg-white px-3 py-2 text-xs font-semibold text-[#1E40AF] hover:bg-[#1E40AF] hover:text-white transition-colors cursor-pointer"
              >
                Open Fraction Calculator
              </button>
            </div>

            {related.length > 0 && (
              <div className="border-t border-[#E2E6EC] pt-4 space-y-3">
                <p className="text-xs font-semibold text-[#111827]">Related guides</p>
                <ul className="space-y-3">
                  {related.map((rel) => (
                    <li key={rel.slug}>
                      <a
                        href={`/blog/${rel.slug}`}
                        onClick={(e) => handleLink(`/blog/${rel.slug}`, e)}
                        className="group block text-xs leading-snug font-medium text-[#374151] hover:text-[#1E40AF]"
                      >
                        {rel.title}
                        <ArrowRight className="ml-1 inline h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </article>
    </>
  );
}
