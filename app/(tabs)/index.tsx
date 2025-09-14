import React, { useState, useRef, useEffect } from 'react';
import { View, FlatList, Dimensions, StyleSheet, Text, ScrollView, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, MessageCircle, Share, Bookmark, Play, Pause } from 'lucide-react-native';
import { FlatGrid } from 'react-native-super-grid';
import ProductCard from '@/components/ProductCard';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { demoApi } from '@/lib/demoApi';
import { Video, Product } from '@/types/database';

const { width: screenWidth } = Dimensions.get('window');

export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [videos, setVideos] = useState<Video[]>([]);
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'foryou' | 'following'>('foryou');

  useEffect(() => {
    loadFeed();
    loadTopProducts();
  }, []);

  const loadFeed = async () => {
    try {
      const feedVideos = await demoApi.getFeed();
      setVideos(feedVideos);
    } catch (error) {
      console.error('Error loading feed:', error);
    }
  };

  const loadTopProducts = async () => {
    try {
      const products = await demoApi.getTopProducts();
      setTopProducts(products);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const handleVideoLike = async (videoId: string) => {
    const video = videos.find(v => v.id === videoId);
    if (video?.is_liked) {
      await demoApi.unlikeVideo(videoId);
    } else {
      await demoApi.likeVideo(videoId);
    }
    // Update local state
    setVideos(prev => prev.map(v => 
      v.id === videoId 
        ? { ...v, is_liked: !v.is_liked, likes: v.is_liked ? v.likes - 1 : v.likes + 1 }
        : v
    ));
  };

  const renderVideoPost = ({ item }: { item: Video }) => (
    <View style={[styles.postContainer, { backgroundColor: colors.surface }]}>
      {/* User Header */}
      <View style={styles.postHeader}>
        <Image 
          source={{ uri: item.user?.avatar_url || 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=200&h=200&fit=crop' }}
          style={styles.userAvatar}
        />
        <View style={styles.userInfo}>
          <View style={styles.userNameRow}>
            <Text style={[styles.userName, { color: colors.text }]}>
              {item.user?.display_name}
            </Text>
            {item.user?.is_verified && (
              <Text style={styles.verifiedBadge}>✓</Text>
            )}
          </View>
          <Text style={[styles.userBusiness, { color: colors.textSecondary }]}>
            {item.user?.business_type} • {item.user?.location}
          </Text>
        </View>
        <Pressable style={[styles.followButton, { backgroundColor: colors.accent }]}>
          <Text style={styles.followButtonText}>Follow</Text>
        </Pressable>
      </View>

      {/* Video Content */}
      <View style={styles.videoContainer}>
        <Image 
          source={{ uri: item.thumbnail_url }}
          style={styles.videoThumbnail}
          resizeMode="cover"
        />
        <View style={styles.playOverlay}>
          <Play size={48} color="white" fill="white" />
        </View>
      </View>

      {/* Post Content */}
      <View style={styles.postContent}>
        <Text style={[styles.postTitle, { color: colors.text }]}>
          {item.title}
        </Text>
        <Text style={[styles.postDescription, { color: colors.textSecondary }]}>
          {item.description}
        </Text>
        
        {/* Hashtags */}
        <View style={styles.hashtagsContainer}>
          {item.hashtags.slice(0, 3).map((tag, index) => (
            <Text key={index} style={[styles.hashtag, { color: colors.accent }]}>
              #{tag}
            </Text>
          ))}
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <Pressable 
          style={styles.actionButton}
          onPress={() => handleVideoLike(item.id)}
        >
          <Heart 
            size={20} 
            color={item.is_liked ? '#FF4458' : colors.textSecondary} 
            fill={item.is_liked ? '#FF4458' : 'transparent'} 
          />
          <Text style={[styles.actionText, { color: colors.textSecondary }]}>
            {item.likes}
          </Text>
        </Pressable>

        <Pressable style={styles.actionButton}>
          <MessageCircle size={20} color={colors.textSecondary} />
          <Text style={[styles.actionText, { color: colors.textSecondary }]}>
            {item.comments_count}
          </Text>
        </Pressable>

        <Pressable style={styles.actionButton}>
          <Share size={20} color={colors.textSecondary} />
        </Pressable>

        <Pressable style={styles.actionButton}>
          <Bookmark 
            size={20} 
            color={colors.textSecondary} 
            fill={item.is_bookmarked ? colors.textSecondary : 'transparent'} 
          />
        </Pressable>
      </View>

      {/* Tagged Products */}
      {item.products && item.products.length > 0 && (
        <View style={styles.taggedProducts}>
          <Text style={[styles.taggedProductsTitle, { color: colors.text }]}>
            Tagged Products
          </Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.taggedProductsScroll}
          >
            {item.products.map((product) => (
              <View key={product.id} style={styles.taggedProductCard}>
                <Image 
                  source={{ uri: product.images[0] }}
                  style={styles.taggedProductImage}
                />
                <Text style={[styles.taggedProductTitle, { color: colors.text }]} numberOfLines={1}>
                  {product.title}
                </Text>
                <Text style={[styles.taggedProductPrice, { color: colors.accent }]}>
                  ₦{product.price.toLocaleString()}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );

  const renderHeader = () => (
    <View style={[styles.header, { backgroundColor: colors.background }]}>
      <Text style={[styles.appTitle, { color: colors.text }]}>VMS</Text>
      
      <View style={styles.tabContainer}>
        <Pressable 
          style={[
            styles.tab,
            activeTab === 'foryou' && { backgroundColor: colors.primary }
          ]}
          onPress={() => setActiveTab('foryou')}
        >
          <Text 
            style={[
              styles.tabText, 
              { color: activeTab === 'foryou' ? colors.background : colors.textSecondary }
            ]}
          >
            For You
          </Text>
        </Pressable>
        <Pressable 
          style={[
            styles.tab,
            activeTab === 'following' && { backgroundColor: colors.primary }
          ]}
          onPress={() => setActiveTab('following')}
        >
          <Text 
            style={[
              styles.tabText, 
              { color: activeTab === 'following' ? colors.background : colors.textSecondary }
            ]}
          >
            Following
          </Text>
        </Pressable>
      </View>
      
      {/* Top Products Section */}
      <View style={styles.productsSection}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Top Products 🔥
        </Text>
        <FlatGrid
          itemDimension={140}
          data={topProducts}
          spacing={12}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => {}} // TODO: Navigate to product details
            />
          )}
          scrollEnabled={false}
          maxItemsPerRow={2}
        />
      </View>
    </View>
  );

  if (!user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.loadingText, { color: colors.text }]}>
          Please login to continue
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={videos}
        renderItem={renderVideoPost}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.feedContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  feedContainer: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 25,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  productsSection: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  postContainer: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
  },
  verifiedBadge: {
    fontSize: 16,
    color: '#3B82F6',
  },
  userBusiness: {
    fontSize: 12,
    marginTop: 2,
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  followButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  videoContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  videoThumbnail: {
    width: '100%',
    height: 200,
  },
  playOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -24,
    marginLeft: -24,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 24,
    padding: 12,
  },
  postContent: {
    marginBottom: 12,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  postDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  hashtagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  hashtag: {
    fontSize: 14,
    fontWeight: '500',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingVertical: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
  },
  taggedProducts: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  taggedProductsTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  taggedProductsScroll: {
    gap: 12,
  },
  taggedProductCard: {
    width: 100,
  },
  taggedProductImage: {
    width: 100,
    height: 80,
    borderRadius: 8,
    marginBottom: 4,
  },
  taggedProductTitle: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  taggedProductPrice: {
    fontSize: 12,
    fontWeight: '600',
  },
  separator: {
    height: 16,
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 50,
  },
});