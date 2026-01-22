/**
 * Web Scraper & API Demo
 * 
 * Demonstrates:
 * - Visiting public pages
 * - Extracting data points
 * - Interacting with web apps
 * - Using API endpoints
 * 
 * Author: Maham W.
 */

import { WebScraper } from './scraper';
import { APIClient } from './api';
import { ScraperResult } from './types';

// Parse command line arguments
const args = process.argv.slice(2);
const modeArg = args.find(a => a.startsWith('--mode='));
const mode = modeArg?.split('=')[1] || 'full';

/**
 * Format and display results
 */
function displayResults(result: ScraperResult): void {
  console.log('\n' + '='.repeat(60));
  console.log(`📊 RESULTS: ${result.source}`);
  console.log('='.repeat(60));
  console.log(`Timestamp: ${result.timestamp}`);
  console.log(`Items: ${result.metadata.itemCount}`);
  console.log(`Execution Time: ${result.metadata.executionTimeMs}ms`);
  console.log('-'.repeat(60));
  console.log('Data Preview:');
  console.log(JSON.stringify(result.data.slice(0, 3), null, 2));
  console.log('='.repeat(60) + '\n');
}

/**
 * Run web scraping demonstration
 */
async function runScrapingDemo(): Promise<void> {
  console.log('\n🌐 WEB SCRAPING DEMONSTRATION\n');
  
  const scraper = new WebScraper({ maxItems: 10 });
  
  try {
    await scraper.init();
    
    // Scrape Hacker News
    const articles = await scraper.scrapeHackerNews();
    displayResults(articles);
    
    // Demonstrate page interaction
    await scraper.demonstrateInteraction();
    
  } finally {
    await scraper.close();
  }
}

/**
 * Run API demonstration
 */
async function runAPIDemo(): Promise<void> {
  console.log('\n🔌 API INTERACTION DEMONSTRATION\n');
  
  const api = new APIClient();
  
  // Fetch from Hacker News API
  const hnStories = await api.getHNTopStories(5);
  displayResults(hnStories);
  
  // Demonstrate REST operations
  await api.demonstrateRESTOperations();
  
  // Fetch users with posts
  const usersData = await api.getUsersWithPosts(3);
  displayResults(usersData);
  
  // Demonstrate error handling
  await api.demonstrateErrorHandling();
}

/**
 * Compare scraping vs API approaches
 */
async function runComparison(): Promise<void> {
  console.log('\n📈 SCRAPING VS API COMPARISON\n');
  
  const scraper = new WebScraper({ maxItems: 5 });
  const api = new APIClient();
  
  try {
    await scraper.init();
    
    // Get data via scraping
    const scrapedData = await scraper.scrapeHackerNews();
    
    // Get data via API
    const apiData = await api.getHNTopStories(5);
    
    console.log('\n📊 Comparison Results:');
    console.log('-'.repeat(40));
    console.log(`Web Scraping: ${scrapedData.metadata.executionTimeMs}ms`);
    console.log(`API Call:     ${apiData.metadata.executionTimeMs}ms`);
    console.log('-'.repeat(40));
    console.log('Note: API is faster but scraping can access');
    console.log('data not available via public APIs.');
    
  } finally {
    await scraper.close();
  }
}

/**
 * Main execution
 */
async function main(): Promise<void> {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║     TypeScript Web Scraper & API Integration Demo         ║');
  console.log('║     Author: Maham W.                                       ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  
  try {
    switch (mode) {
      case 'scrape':
        await runScrapingDemo();
        break;
      case 'api':
        await runAPIDemo();
        break;
      case 'compare':
        await runComparison();
        break;
      case 'full':
      default:
        await runScrapingDemo();
        await runAPIDemo();
        await runComparison();
        break;
    }
    
    console.log('\n✅ All demonstrations completed successfully!\n');
    
  } catch (error) {
    console.error('\n❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

// Run the demo
main();
