import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ALL_ARTICLES, type BlogArticle } from '../data/articles';
import { AdPlaceholder } from '../components/AdPlaceholder';

interface BlogIndexPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: ('All' | BlogArticle['category'])[] = [
  'All',
  'Operations',
  'Core Concepts',
  'Conversions',
  'Practical Math',
];

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  const [category, setCategory] = useState<'All' | BlogArticle['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ARTICLES.filter((article) => {
      const catMatch = category === 'All' || article.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const handleLink = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  const leadArticle = filtered[0] && category === 'All' && !query.trim() ? filtered[0] : null;
  const listArticles = leadArticle ? filtered.slice(1) : filtered;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="max-w-3xl space-y-3">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
          Fraction guides &amp; tutorials
        </h1>
        <p className="text-base leading-relaxed text-[#4B5563]">
          Ten complete step-by-step articles explaining addition, subtraction, multiplication, division, mixed numbers,
          simplification, decimals, comparisons, and everyday measurements.
        </p>
      </div>

      {/* Interactive Filter Tabs & Search */}
      <div className="flex flex-col gap-4 border-y border-[#E2E6EC] py-4 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex flex-wrap gap-1 rounded-lg bg-[#F1F3F7] p-1" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-white text-[#1E40AF] shadow-[0_1px_2px_rgba(17,24,39,0.08)]' : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
          <label htmlFor="blog-search" className="sr-only">
            Search fraction guides
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides…"
            className="w-full rounded-md border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
          />
        </div>
      </div>

      {/* Lead Story (when unfiltered) */}
      {leadArticle && (
        <article className="rounded-xl border border-[#E2E6EC] bg-white p-6 sm:p-8 space-y-4">
          <p className="text-xs text-[#6B7280]">
            Featured guide <span aria-hidden="true">·</span> {leadArticle.category}{' '}
            <span aria-hidden="true">·</span> {leadArticle.readTime}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111827] max-w-3xl">
            <a
              href={`/blog/${leadArticle.slug}`}
              onClick={(e) => handleLink(`/blog/${leadArticle.slug}`, e)}
              className="hover:text-[#1E40AF] transition-colors"
            >
              {leadArticle.title}
            </a>
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#4B5563]">{leadArticle.excerpt}</p>
          <a
            href={`/blog/${leadArticle.slug}`}
            onClick={(e) => handleLink(`/blog/${leadArticle.slug}`, e)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline underline-offset-4"
          >
            Read full guide
            <ArrowRight className="h-4 w-4" />
          </a>
        </article>
      )}

      {/* Article Grid */}
      {listArticles.length === 0 ? (
        <div className="rounded-lg border border-[#E2E6EC] bg-white p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-[#111827]">No guides match your search</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {listArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-lg border border-[#E2E6EC] bg-white p-6 space-y-4 hover:border-[#94A3B8] transition-colors"
            >
              <div className="space-y-2.5">
                <p className="text-xs text-[#6B7280]">
                  {article.category} <span aria-hidden="true">·</span> {article.readTime}
                </p>
                <h2 className="font-display text-xl font-semibold text-[#111827] leading-snug">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => handleLink(`/blog/${article.slug}`, e)}
                    className="hover:text-[#1E40AF] transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5563]">{article.excerpt}</p>
              </div>
              <a
                href={`/blog/${article.slug}`}
                onClick={(e) => handleLink(`/blog/${article.slug}`, e)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline underline-offset-4"
              >
                Read guide
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      )}

      <AdPlaceholder />
    </div>
  );
}
