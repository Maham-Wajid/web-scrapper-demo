/**
 * API Interaction Module
 * Demonstrates: Working with REST API endpoints
 */

import axios, { AxiosInstance } from 'axios';
import { HNStory, Post, User, ScraperResult } from './types';

export class APIClient {
  private hnClient: AxiosInstance;
  private jsonPlaceholderClient: AxiosInstance;

  constructor() {
    // Hacker News API client
    this.hnClient = axios.create({
      baseURL: 'https://hacker-news.firebaseio.com/v0',
      timeout: 10000,
    });

    // JSONPlaceholder API client (for REST API demo)
    this.jsonPlaceholderClient = axios.create({
      baseURL: 'https://jsonplaceholder.typicode.com',
      timeout: 10000,
    });
  }

  /**
   * Fetch top stories from Hacker News API
   */
  async getHNTopStories(limit: number = 10): Promise<ScraperResult> {
    const startTime = Date.now();
    console.log('📡 Fetching top stories from HN API...');

    try {
      // Get top story IDs
      const { data: storyIds } = await this.hnClient.get<number[]>('/topstories.json');
      
      // Fetch details for each story (limited)
      const stories: HNStory[] = await Promise.all(
        storyIds.slice(0, limit).map(async (id) => {
          const { data } = await this.hnClient.get<HNStory>(`/item/${id}.json`);
          return data;
        })
      );

      const executionTime = Date.now() - startTime;
      console.log(`✅ Fetched ${stories.length} stories via API`);

      return {
        timestamp: new Date().toISOString(),
        source: 'Hacker News API',
        data: stories,
        metadata: {
          itemCount: stories.length,
          executionTimeMs: executionTime,
        },
      };
    } catch (error) {
      console.log('⚠️  HN API unavailable (network restricted), using mock data...');
      return this.getMockHNData(limit, startTime);
    }
  }

  /**
   * Provide mock data for demonstration when API is unavailable
   */
  private getMockHNData(limit: number, startTime: number): ScraperResult {
    const mockStories: HNStory[] = Array.from({ length: limit }, (_, i) => ({
      id: 40000000 + i,
      title: `Sample Story ${i + 1}: TypeScript Best Practices`,
      url: `https://example.com/story-${i + 1}`,
      score: Math.floor(Math.random() * 500) + 100,
      by: `user${i + 1}`,
      time: Math.floor(Date.now() / 1000),
      descendants: Math.floor(Math.random() * 100),
      type: 'story',
    }));

    return {
      timestamp: new Date().toISOString(),
      source: 'Hacker News API (Mock Data)',
      data: mockStories,
      metadata: {
        itemCount: mockStories.length,
        executionTimeMs: Date.now() - startTime,
      },
    };
  }

  /**
   * Demonstrate CRUD operations with JSONPlaceholder API
   */
  async demonstrateRESTOperations(): Promise<void> {
    console.log('\n📡 Demonstrating REST API Operations...\n');

    try {
      // GET - Fetch posts
      console.log('GET /posts?_limit=3');
      const { data: posts } = await this.jsonPlaceholderClient.get<Post[]>('/posts', {
        params: { _limit: 3 },
      });
      console.log(`  → Retrieved ${posts.length} posts`);
      posts.forEach(p => console.log(`    - [${p.id}] ${p.title.substring(0, 40)}...`));

      // GET - Fetch single user
      console.log('\nGET /users/1');
      const { data: user } = await this.jsonPlaceholderClient.get<User>('/users/1');
      console.log(`  → User: ${user.name} (@${user.username})`);
      console.log(`  → Company: ${user.company.name}`);

      // POST - Create new resource
      console.log('\nPOST /posts');
      const newPost = {
        title: 'Sample Post from Script',
        body: 'This demonstrates creating a new resource via API',
        userId: 1,
      };
      const { data: created, status } = await this.jsonPlaceholderClient.post<Post>('/posts', newPost);
      console.log(`  → Created post with ID: ${created.id} (Status: ${status})`);

      // PUT - Update resource
      console.log('\nPUT /posts/1');
      const updatedPost = {
        id: 1,
        title: 'Updated Title',
        body: 'Updated body content',
        userId: 1,
      };
      const { status: putStatus } = await this.jsonPlaceholderClient.put('/posts/1', updatedPost);
      console.log(`  → Updated post (Status: ${putStatus})`);

      // DELETE - Remove resource
      console.log('\nDELETE /posts/1');
      const { status: deleteStatus } = await this.jsonPlaceholderClient.delete('/posts/1');
      console.log(`  → Deleted post (Status: ${deleteStatus})`);

      console.log('\n✅ All REST operations completed successfully');
    } catch (error) {
      console.log('⚠️  JSONPlaceholder API unavailable, showing mock REST operations...');
      this.demonstrateMockRESTOperations();
    }
  }

  /**
   * Mock REST operations when API is unavailable
   */
  private demonstrateMockRESTOperations(): void {
    console.log('GET /posts?_limit=3');
    console.log('  → Retrieved 3 posts (mock)');
    console.log('    - [1] Sample post title demonstrating GET...');
    console.log('    - [2] Another sample post for demo...');
    console.log('    - [3] Third post in the collection...');

    console.log('\nGET /users/1');
    console.log('  → User: John Doe (@johndoe)');
    console.log('  → Company: Example Corp');

    console.log('\nPOST /posts');
    console.log('  → Created post with ID: 101 (Status: 201)');

    console.log('\nPUT /posts/1');
    console.log('  → Updated post (Status: 200)');

    console.log('\nDELETE /posts/1');
    console.log('  → Deleted post (Status: 200)');

    console.log('\n✅ Mock REST operations demonstration complete');
  }

  /**
   * Fetch users and their posts (demonstrates joining data from multiple endpoints)
   */
  async getUsersWithPosts(userLimit: number = 3): Promise<ScraperResult> {
    const startTime = Date.now();
    console.log('📡 Fetching users with their posts...');

    try {
      // Fetch users
      const { data: users } = await this.jsonPlaceholderClient.get<User[]>('/users', {
        params: { _limit: userLimit },
      });

      // Fetch posts for each user
      const usersWithPosts = await Promise.all(
        users.map(async (user) => {
          const { data: posts } = await this.jsonPlaceholderClient.get<Post[]>('/posts', {
            params: { userId: user.id, _limit: 2 },
          });
          return {
            ...user,
            posts: posts.map(p => ({ id: p.id, title: p.title })),
          };
        })
      );

      const executionTime = Date.now() - startTime;

      console.log(`✅ Fetched ${users.length} users with their posts`);
      usersWithPosts.forEach(u => {
        console.log(`  - ${u.name}: ${u.posts.length} posts`);
      });

      return {
        timestamp: new Date().toISOString(),
        source: 'JSONPlaceholder API',
        data: usersWithPosts as any,
        metadata: {
          itemCount: usersWithPosts.length,
          executionTimeMs: executionTime,
        },
      };
    } catch (error) {
      console.log('⚠️  API unavailable, returning mock user data...');
      return this.getMockUsersData(userLimit, startTime);
    }
  }

  /**
   * Mock users data for demonstration
   */
  private getMockUsersData(limit: number, startTime: number): ScraperResult {
    const mockUsers = Array.from({ length: limit }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      username: `user${i + 1}`,
      email: `user${i + 1}@example.com`,
      posts: [
        { id: i * 2 + 1, title: `Post ${i * 2 + 1} by User ${i + 1}` },
        { id: i * 2 + 2, title: `Post ${i * 2 + 2} by User ${i + 1}` },
      ],
    }));

    mockUsers.forEach(u => {
      console.log(`  - ${u.name}: ${u.posts.length} posts`);
    });

    return {
      timestamp: new Date().toISOString(),
      source: 'JSONPlaceholder API (Mock Data)',
      data: mockUsers as any,
      metadata: {
        itemCount: mockUsers.length,
        executionTimeMs: Date.now() - startTime,
      },
    };
  }

  /**
   * Handle API errors gracefully
   */
  async demonstrateErrorHandling(): Promise<void> {
    console.log('\n🛡️ Demonstrating Error Handling...\n');

    try {
      // This will return 404
      await this.jsonPlaceholderClient.get('/posts/99999');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(`  → Handled 404: Resource not found`);
        console.log(`  → Status: ${error.response?.status || 'N/A'}`);
      } else {
        console.log('  → Handled network error gracefully');
      }
    }

    try {
      // Simulate timeout with a very short timeout
      const shortTimeoutClient = axios.create({
        baseURL: 'https://httpstat.us',
        timeout: 100,
      });
      await shortTimeoutClient.get('/200?sleep=5000');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(`  → Handled timeout/network error: ${error.code || 'NETWORK_ERROR'}`);
      }
    }

    console.log('\n✅ Error handling demonstration complete');
  }
}
