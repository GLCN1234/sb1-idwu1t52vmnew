export interface User {
  id: string;
  email: string;
  phone?: string;
  display_name: string;
  avatar_url?: string;
  bio?: string;
  business_type?: string;
  location?: string;
  is_verified: boolean;
  followers_count: number;
  following_count: number;
  created_at: string;
}

export interface Video {
  id: string;
  user_id: string;
  user?: User;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  hashtags: string[];
  product_ids: string[];
  products?: Product[];
  views: number;
  likes: number;
  comments_count: number;
  is_liked?: boolean;
  is_bookmarked?: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  seller_id: string;
  seller?: User;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  sku?: string;
  stock: number;
  created_at: string;
}

export interface Comment {
  id: string;
  user_id: string;
  user?: User;
  video_id: string;
  text: string;
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  sender?: User;
  receiver?: User;
  text: string;
  attachments: string[];
  created_at: string;
}

export interface Conversation {
  id: string;
  participant: User;
  last_message?: Message;
  unread_count: number;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'like' | 'comment' | 'follow' | 'message' | 'purchase';
  payload: any;
  read: boolean;
  created_at: string;
}

export interface Follow {
  follower_id: string;
  followee_id: string;
  created_at: string;
}