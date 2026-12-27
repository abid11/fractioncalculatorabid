import type { BlogArticle } from './articleTypes';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export type { BlogArticle, ArticleExample, ArticleSection } from './articleTypes';

export const ALL_ARTICLES: BlogArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getArticleWordCount(article: BlogArticle): number {
  const parts: string[] = [...article.intro];
  for (const s of article.sections) {
    parts.push(s.heading, ...s.paragraphs);
    if (s.bulletPoints) parts.push(...s.bulletPoints);
    if (s.example) {
      parts.push(s.example.title, s.example.problem, ...s.example.steps, s.example.answer);
    }
  }
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
