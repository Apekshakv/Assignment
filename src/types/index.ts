export type ContentCategory = "technology" | "sports" | "finance" | "entertainment" | "science" | "health";

export type ContentSource = "news" | "recommendation" | "social";

export interface ContentItem {
  id: string;
  source: ContentSource;
  category: ContentCategory;
  title: string;
  description: string;
  author: string;
  imageSeed: string;
  publishedAt: string;
  ctaLabel: string;
  trendingScore: number;
}

export interface UserPreferences {
  categories: ContentCategory[];
  sources: ContentSource[];
}

export interface FetchContentParams {
  categories: ContentCategory[];
  sources: ContentSource[];
  query?: string;
  page: number;
}
