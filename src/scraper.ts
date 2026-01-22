/**
 * Web Scraper Module
 * Demonstrates: Visiting public pages, extracting data points, interacting with apps
 */

import { chromium, Browser, Page } from 'playwright';
import { ScrapedArticle, ScraperConfig, ScraperResult } from './types';

const DEFAULT_CONFIG: ScraperConfig = {
  headless: true,
  timeout: 30000,
  maxItems: 10,
};

export class WebScraper {
  private browser: Browser | null = null;
  private page: Page | null = null;
  private config: ScraperConfig;

  constructor(config: Partial<ScraperConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  /**
   * Initialize the browser instance
   */
  async init(): Promise<void> {
    console.log('🚀 Launching browser...');
    this.browser = await chromium.launch({
      headless: this.config.headless,
    });
    this.page = await this.browser.newPage();
    await this.page.setViewportSize({ width: 1280, height: 720 });
  }

  /**
   * Clean up browser resources
   */
  async close(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      console.log('✅ Browser closed');
    }
  }

  /**
   * Visit a page and wait for it to load
   */
  async visitPage(url: string): Promise<void> {
    if (!this.page) throw new Error('Browser not initialized');
    
    console.log(`📄 Visiting: ${url}`);
    await this.page.goto(url, { 
      waitUntil: 'domcontentloaded',
      timeout: this.config.timeout 
    });
    console.log(`✅ Page loaded: ${await this.page.title()}`);
  }

  /**
   * Scrape Hacker News front page
   * Demonstrates: Data extraction from a real public page
   */
  async scrapeHackerNews(): Promise<ScraperResult> {
    if (!this.page) throw new Error('Browser not initialized');

    const startTime = Date.now();
    await this.visitPage('https://news.ycombinator.com');

    console.log('🔍 Extracting article data...');

    const articles: ScrapedArticle[] = await this.page.evaluate((maxItems: number) => {
      const results: ScrapedArticle[] = [];
      const rows = document.querySelectorAll('tr.athing');

      for (let i = 0; i < Math.min(rows.length, maxItems); i++) {
        const row = rows[i];
        const subtext = row.nextElementSibling;

        // Extract title and link
        const titleElement = row.querySelector('.titleline > a');
        const title = titleElement?.textContent || '';
        const url = titleElement?.getAttribute('href') || null;

        // Extract rank
        const rankElement = row.querySelector('.rank');
        const rank = parseInt(rankElement?.textContent || '0');

        // Extract metadata from subtext row
        const scoreElement = subtext?.querySelector('.score');
        const points = parseInt(scoreElement?.textContent || '0');

        const authorElement = subtext?.querySelector('.hnuser');
        const author = authorElement?.textContent || 'unknown';

        const commentsElement = subtext?.querySelectorAll('a');
        let commentCount = 0;
        commentsElement?.forEach((a: Element) => {
          const text = a.textContent || '';
          if (text.includes('comment')) {
            commentCount = parseInt(text) || 0;
          }
        });

        // Get HN discussion link
        const hnLinkElement = row.querySelector('.titleline > a');
        const itemId = row.getAttribute('id');
        const hnLink = `https://news.ycombinator.com/item?id=${itemId}`;

        results.push({
          rank,
          title,
          url: url?.startsWith('http') ? url : null,
          points,
          author,
          commentCount,
          hnLink,
        });
      }

      return results;
    }, this.config.maxItems);

    const executionTime = Date.now() - startTime;

    console.log(`✅ Extracted ${articles.length} articles`);

    return {
      timestamp: new Date().toISOString(),
      source: 'Hacker News (Web Scraping)',
      data: articles,
      metadata: {
        itemCount: articles.length,
        executionTimeMs: executionTime,
      },
    };
  }

  /**
   * Demonstrate page interaction
   * Clicks elements, fills forms, navigates
   */
  async demonstrateInteraction(): Promise<void> {
    if (!this.page) throw new Error('Browser not initialized');

    await this.visitPage('https://news.ycombinator.com');

    console.log('🖱️ Demonstrating page interactions...');

    // Example: Click on "new" link to navigate
    await this.page.click('a[href="newest"]');
    await this.page.waitForLoadState('domcontentloaded');
    console.log('✅ Navigated to "newest" page');

    // Example: Scroll down the page
    await this.page.evaluate(() => window.scrollBy(0, 500));
    console.log('✅ Scrolled page');

    // Example: Get page info after interaction
    const title = await this.page.title();
    const url = this.page.url();
    console.log(`📍 Current page: ${title} (${url})`);
  }

  /**
   * Take a screenshot (useful for debugging/verification)
   */
  async takeScreenshot(filename: string): Promise<void> {
    if (!this.page) throw new Error('Browser not initialized');
    
    await this.page.screenshot({ path: filename, fullPage: false });
    console.log(`📸 Screenshot saved: ${filename}`);
  }
}
