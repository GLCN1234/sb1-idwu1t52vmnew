import { User, Video, Product, Message, Conversation, Notification } from '@/types/database';

export const demoUsers: User[] = [
  {
    id: 'user-1',
    email: 'amina@demo.com',
    display_name: 'Amina Pepper Seller',
    avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=200&h=200&fit=crop',
    bio: 'Fresh peppers and spices daily! 🌶️ Lagos Island',
    business_type: 'Food & Spices',
    location: 'Lagos Island, Nigeria',
    is_verified: true,
    followers_count: 1250,
    following_count: 340,
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 'user-2',
    email: 'ibrahim@demo.com',
    display_name: 'Ibrahim Shoemaker',
    avatar_url: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?w=200&h=200&fit=crop',
    bio: 'Handcrafted leather shoes & repairs 👞 Quality guaranteed',
    business_type: 'Fashion & Footwear',
    location: 'Kano, Nigeria',
    is_verified: true,
    followers_count: 890,
    following_count: 120,
    created_at: '2024-01-10T08:30:00Z'
  },
  {
    id: 'user-3',
    email: 'grace@demo.com',
    display_name: 'Grace Fashion',
    avatar_url: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?w=200&h=200&fit=crop',
    bio: 'Ankara & modern fashion designs ✨ Custom orders available',
    business_type: 'Fashion & Design',
    location: 'Abuja, Nigeria',
    is_verified: true,
    followers_count: 3240,
    following_count: 890,
    created_at: '2024-01-05T14:20:00Z'
  },
  {
    id: 'user-4',
    email: 'olu@demo.com',
    display_name: 'Olu Fresh Market',
    avatar_url: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?w=200&h=200&fit=crop',
    bio: 'Fresh fruits & vegetables 🥬🍅 Farm to table daily',
    business_type: 'Agriculture & Food',
    location: 'Ibadan, Nigeria',
    is_verified: false,
    followers_count: 567,
    following_count: 234,
    created_at: '2024-01-20T09:45:00Z'
  },
  {
    id: 'user-5',
    email: 'customer1@demo.com',
    display_name: 'Sarah Customer',
    avatar_url: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=200&h=200&fit=crop',
    bio: 'Love supporting local businesses! 💕',
    business_type: null,
    location: 'Lagos, Nigeria',
    is_verified: false,
    followers_count: 123,
    following_count: 456,
    created_at: '2024-01-25T11:30:00Z'
  }
];

export const demoProducts: Product[] = [
  {
    id: 'product-1',
    seller_id: 'user-1',
    title: 'Fresh Scotch Bonnet Peppers',
    description: 'Spicy and fresh scotch bonnet peppers, perfect for Nigerian dishes. Harvested daily.',
    price: 500,
    currency: 'NGN',
    images: ['https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?w=400&h=400&fit=crop'],
    stock: 50,
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: 'product-2',
    seller_id: 'user-2',
    title: 'Handcrafted Leather Oxford Shoes',
    description: 'Premium leather oxford shoes, handmade with attention to detail. Available in brown and black.',
    price: 25000,
    currency: 'NGN',
    images: ['https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?w=400&h=400&fit=crop'],
    stock: 8,
    created_at: '2024-01-10T09:00:00Z'
  },
  {
    id: 'product-3',
    seller_id: 'user-3',
    title: 'Ankara Print Dress',
    description: 'Beautiful ankara print dress with modern cut. Custom sizes available. Made with authentic Nigerian fabric.',
    price: 15000,
    currency: 'NGN',
    images: ['https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?w=400&h=400&fit=crop'],
    stock: 12,
    created_at: '2024-01-05T15:00:00Z'
  },
  {
    id: 'product-4',
    seller_id: 'user-4',
    title: 'Organic Tomatoes',
    description: 'Fresh organic tomatoes, locally grown. Perfect for cooking and salads.',
    price: 800,
    currency: 'NGN',
    images: ['https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?w=400&h=400&fit=crop'],
    stock: 100,
    created_at: '2024-01-20T10:15:00Z'
  }
];

export const demoVideos: Video[] = [
  {
    id: 'video-1',
    user_id: 'user-1',
    title: 'Fresh pepper harvest today!',
    description: 'Just harvested these beautiful scotch bonnets! Perfect for your jollof rice 🌶️ #freshpeppers #spicy #nigerianfood',
    video_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_360x240_1mb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?w=300&h=400&fit=crop',
    hashtags: ['freshpeppers', 'spicy', 'nigerianfood', 'harvest'],
    product_ids: ['product-1'],
    views: 1240,
    likes: 89,
    comments_count: 12,
    created_at: '2024-01-25T14:30:00Z'
  },
  {
    id: 'video-2',
    user_id: 'user-2',
    title: 'Shoe making process',
    description: 'Watch me craft these beautiful oxford shoes from scratch! Every stitch matters ✨ #handmade #leather #shoes #craftsmanship',
    video_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_360x240_2mb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?w=300&h=400&fit=crop',
    hashtags: ['handmade', 'leather', 'shoes', 'craftsmanship'],
    product_ids: ['product-2'],
    views: 2150,
    likes: 156,
    comments_count: 23,
    created_at: '2024-01-24T16:45:00Z'
  },
  {
    id: 'video-3',
    user_id: 'user-3',
    title: 'New ankara collection',
    description: 'Check out my latest ankara designs! Which one is your favorite? 💖 #ankara #fashion #dress #style',
    video_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_360x240_1mb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?w=300&h=400&fit=crop',
    hashtags: ['ankara', 'fashion', 'dress', 'style'],
    product_ids: ['product-3'],
    views: 3420,
    likes: 267,
    comments_count: 45,
    created_at: '2024-01-23T12:20:00Z'
  },
  {
    id: 'video-4',
    user_id: 'user-4',
    title: 'Farm fresh vegetables',
    description: 'Straight from the farm to your table! These tomatoes are so fresh 🍅 #organic #fresh #vegetables #farming',
    video_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_360x240_2mb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?w=300&h=400&fit=crop',
    hashtags: ['organic', 'fresh', 'vegetables', 'farming'],
    product_ids: ['product-4'],
    views: 890,
    likes: 67,
    comments_count: 8,
    created_at: '2024-01-22T08:15:00Z'
  }
];

// Add user and product data to videos
demoVideos.forEach(video => {
  video.user = demoUsers.find(user => user.id === video.user_id);
  video.products = demoProducts.filter(product => video.product_ids.includes(product.id));
});

// Add seller data to products
demoProducts.forEach(product => {
  product.seller = demoUsers.find(user => user.id === product.seller_id);
});

export const demoConversations: Conversation[] = [
  {
    id: 'conv-1',
    participant: demoUsers[0],
    last_message: {
      id: 'msg-1',
      sender_id: 'user-1',
      receiver_id: 'user-5',
      text: 'Hello! Thanks for your interest in the peppers',
      attachments: [],
      created_at: '2024-01-25T16:30:00Z'
    },
    unread_count: 1
  },
  {
    id: 'conv-2',
    participant: demoUsers[1],
    last_message: {
      id: 'msg-2',
      sender_id: 'user-5',
      receiver_id: 'user-2',
      text: 'Are the shoes still available?',
      attachments: [],
      created_at: '2024-01-25T15:45:00Z'
    },
    unread_count: 0
  }
];

export const demoNotifications: Notification[] = [
  {
    id: 'notif-1',
    user_id: 'user-5',
    type: 'like',
    payload: { video_id: 'video-1', user_name: 'Amina Pepper Seller' },
    read: false,
    created_at: '2024-01-25T17:00:00Z'
  },
  {
    id: 'notif-2',
    user_id: 'user-5',
    type: 'follow',
    payload: { user_id: 'user-2', user_name: 'Ibrahim Shoemaker' },
    read: false,
    created_at: '2024-01-25T16:30:00Z'
  }
];