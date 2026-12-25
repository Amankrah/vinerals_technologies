import type { Article } from '@/content/articles';

/** The words of one article in French. Everything else comes from the English entry. */
export type ArticleText = Pick<
  Article,
  | 'title'
  | 'description'
  | 'excerpt'
  | 'category'
  | 'tags'
  | 'readTime'
  | 'imageAlt'
  | 'navTitle'
  | 'content'
>;
