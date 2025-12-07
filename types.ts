export interface RSSItem {
  title: string;
  pubDate: string;
  link: string;
  guid: string;
  author: string;
  thumbnail: string;
  description: string;
  content: string;
  enclosure?: Record<string, any>;
  categories: string[];
  sourceName?: string; // Added manually after fetch
  color?: string;
}

export interface FeedConfig {
  id: string;
  url: string;
  name: string;
  color: string;
  category: 'TREASURY' | 'FEDERAL RESERVE' | 'MORTGAGE' | 'REAL ESTATE' | 'LEGISLATION' | 'REGULATION' | 'EXECUTIVE' | 'NEWS' | 'CANADA' | 'STATE_DEPT' | 'RESEARCH' | 'CRYPTO' | 'UK' | 'MILITARY' | 'ENERGY' | 'ASIA_PACIFIC' | 'EUROZONE' | 'GLOBAL_MACRO';
}