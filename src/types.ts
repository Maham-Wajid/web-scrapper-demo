/**
 * Type definitions for the web scraper demo
 */

// Scraped article from Hacker News
export interface ScrapedArticle {
  rank: number;
  title: string;
  url: string | null;
  points: number;
  author: string;
  commentCount: number;
  hnLink: string;
}

// API response from Hacker News API
export interface HNStory {
  id: number;
  title: string;
  url?: string;
  score: number;
  by: string;
  time: number;
  descendants: number;
  type: string;
}

// API response from JSONPlaceholder (for demonstrating REST API interaction)
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
  };
}

// Combined result type
export interface ScraperResult {
  timestamp: string;
  source: string;
  data: ScrapedArticle[] | HNStory[] | Post[] | User[];
  metadata: {
    itemCount: number;
    executionTimeMs: number;
  };
}

// Configuration options
export interface ScraperConfig {
  headless: boolean;
  timeout: number;
  maxItems: number;
}
