import { demoUsers, demoVideos, demoProducts, demoConversations, demoNotifications } from './demoData';
import { User, Video, Product, Conversation, Notification } from '@/types/database';

class DemoAPI {
  private currentUser: User | null = null;

  // Auth
  async demoLogin(email: string): Promise<{ user: User; token: string }> {
    const user = demoUsers.find(u => u.email === email) || demoUsers[4]; // Default to customer
    this.currentUser = user;
    return {
      user,
      token: 'demo-jwt-token-' + user.id
    };
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  // Feed
  async getFeed(page = 1, limit = 10): Promise<Video[]> {
    const start = (page - 1) * limit;
    const end = start + limit;
    return demoVideos.slice(start, end);
  }

  // Videos
  async getVideo(id: string): Promise<Video | null> {
    return demoVideos.find(v => v.id === id) || null;
  }

  async likeVideo(videoId: string): Promise<boolean> {
    const video = demoVideos.find(v => v.id === videoId);
    if (video) {
      video.likes += 1;
      video.is_liked = true;
      return true;
    }
    return false;
  }

  async unlikeVideo(videoId: string): Promise<boolean> {
    const video = demoVideos.find(v => v.id === videoId);
    if (video && video.is_liked) {
      video.likes -= 1;
      video.is_liked = false;
      return true;
    }
    return false;
  }

  // Products
  async getTopProducts(): Promise<Product[]> {
    return demoProducts.slice(0, 4);
  }

  async getProduct(id: string): Promise<Product | null> {
    return demoProducts.find(p => p.id === id) || null;
  }

  async getUserProducts(userId: string): Promise<Product[]> {
    return demoProducts.filter(p => p.seller_id === userId);
  }

  // Users
  async getUser(id: string): Promise<User | null> {
    return demoUsers.find(u => u.id === id) || null;
  }

  async searchUsers(query: string): Promise<User[]> {
    return demoUsers.filter(u => 
      u.display_name.toLowerCase().includes(query.toLowerCase()) ||
      (u.business_type && u.business_type.toLowerCase().includes(query.toLowerCase()))
    );
  }

  // Messages
  async getConversations(): Promise<Conversation[]> {
    return demoConversations;
  }

  async sendMessage(receiverId: string, text: string): Promise<boolean> {
    // In demo mode, just return success
    return true;
  }

  // Notifications
  async getNotifications(): Promise<Notification[]> {
    return demoNotifications;
  }

  async markNotificationRead(id: string): Promise<boolean> {
    const notification = demoNotifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
      return true;
    }
    return false;
  }

  // Search
  async search(query: string): Promise<{ users: User[]; products: Product[]; videos: Video[] }> {
    const users = this.searchUsers(query);
    const products = demoProducts.filter(p => 
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    );
    const videos = demoVideos.filter(v =>
      v.title.toLowerCase().includes(query.toLowerCase()) ||
      v.description.toLowerCase().includes(query.toLowerCase()) ||
      v.hashtags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    return { users: users.slice(0, 5), products: products.slice(0, 5), videos: videos.slice(0, 5) };
  }
}

export const demoApi = new DemoAPI();