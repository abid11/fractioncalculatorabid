export interface ArticleExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  example?: ArticleExample;
  bulletPoints?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: 'Operations' | 'Core Concepts' | 'Conversions' | 'Practical Math';
  datePublished: string;
  dateModified: string;
  readTime: string;
  excerpt: string;
  calculatorMode: 'calculate' | 'simplify' | 'decimal' | 'compare';
  calculatorLabel: string;
  intro: string[];
  sections: ArticleSection[];
  relatedSlugs: string[];
}
