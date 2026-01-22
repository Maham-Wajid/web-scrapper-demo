# TypeScript Web Scraper & API Integration Demo

A professional demonstration of web scraping, page interaction, and API integration using TypeScript.

## 🎯 Overview

This project demonstrates:
- **Visiting public pages** using Playwright browser automation
- **Extracting data points** from real websites (Hacker News)
- **Interacting with web apps** (clicking, scrolling, navigation)
- **Using API endpoints** (REST operations: GET, POST, PUT, DELETE)

## 🛠️ Tech Stack

- **TypeScript** - Type-safe development
- **Playwright** - Browser automation and web scraping
- **Axios** - HTTP client for API interactions
- **Node.js** - Runtime environment

## 📁 Project Structure

```
web-scraper-demo/
├── src/
│   ├── index.ts      # Main entry point
│   ├── scraper.ts    # Web scraping module (Playwright)
│   ├── api.ts        # API interaction module (Axios)
│   └── types.ts      # TypeScript interfaces
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or download the project
cd web-scraper-demo

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

### Running the Demo

```bash
# Run full demonstration (scraping + API + comparison)
npm run full

# Run only web scraping demo
npm run scrape

# Run only API demo
npm run api

# Build for production
npm run build
npm start
```

## 📖 Features Demonstrated

### 1. Web Scraping (`scraper.ts`)

```typescript
const scraper = new WebScraper({ maxItems: 10 });
await scraper.init();

// Visit page and extract data
const articles = await scraper.scrapeHackerNews();

// Interact with page elements
await scraper.demonstrateInteraction();
```

**Capabilities:**
- Launch headless browser
- Navigate to pages
- Extract structured data from DOM
- Click elements and fill forms
- Take screenshots
- Handle page load states

### 2. API Integration (`api.ts`)

```typescript
const api = new APIClient();

// Fetch data from APIs
const stories = await api.getHNTopStories(10);

// Full REST operations
await api.demonstrateRESTOperations();
```

**Capabilities:**
- GET, POST, PUT, DELETE requests
- Query parameters and request bodies
- Response parsing and typing
- Error handling
- Timeout management
- Joining data from multiple endpoints

### 3. Type Safety (`types.ts`)

All data structures are fully typed:

```typescript
interface ScrapedArticle {
  rank: number;
  title: string;
  url: string | null;
  points: number;
  author: string;
  commentCount: number;
}
```

## 📊 Sample Output

```
╔════════════════════════════════════════════════════════════╗
║     TypeScript Web Scraper & API Integration Demo         ║
╚════════════════════════════════════════════════════════════╝

🌐 WEB SCRAPING DEMONSTRATION

🚀 Launching browser...
📄 Visiting: https://news.ycombinator.com
✅ Page loaded: Hacker News
🔍 Extracting article data...
✅ Extracted 10 articles

════════════════════════════════════════════════════════════
📊 RESULTS: Hacker News (Web Scraping)
════════════════════════════════════════════════════════════
Timestamp: 2024-01-15T10:30:00.000Z
Items: 10
Execution Time: 1523ms
```

## 🔧 Customization

### Scraper Configuration

```typescript
const scraper = new WebScraper({
  headless: true,      // Run browser in headless mode
  timeout: 30000,      // Page load timeout (ms)
  maxItems: 10,        // Maximum items to scrape
});
```

### API Client Configuration

The API client can be extended for different endpoints:

```typescript
const client = axios.create({
  baseURL: 'https://your-api.com',
  timeout: 10000,
  headers: {
    'Authorization': 'Bearer token',
  },
});
```

## 🧪 Testing

```bash
# Run TypeScript type checking
npx tsc --noEmit

# Run the demo in development mode
npm run dev
```

## 📝 Use Cases

This architecture is suitable for:

- **Data aggregation** from multiple sources
- **Price monitoring** and comparison
- **Content extraction** for analysis
- **Automated testing** of web applications
- **API integration** with third-party services
- **ETL pipelines** for data processing

## 👤 Author

**Maham W.**  
Software Developer | Backend & Full-Stack

## 📄 License

MIT License - feel free to use this code for your projects.
