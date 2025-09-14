import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Image, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Moon, Sun, LogOut, ShoppingBag, Users, Heart, Share } from 'lucide-react-native';
import { FlatGrid } from 'react-native-super-grid';
import ProductCard from '@/components/ProductCard';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { demoApi } from '@/lib/demoApi';
import { Product } from '@/types/database';

export default function ProfileScreen() {
  const { colors, theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [userProducts, setUserProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'posts' | 'products'>('posts');

  useEffect(() => {
    if (user) {
      loadUserProducts();
    }
  }, [user]);

  const loadUserProducts = async () => {
    if (!user) return;
    
    try {
      const products = await demoApi.getUserProducts(user.id);
      setUserProducts(products);
    } catch (error) {
      console.error('Error loading user products:', error);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  if (!user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>
          Please login to view profile
        </Text>
      </SafeAreaView>
    );
  }

  const stats = [
    { label: 'Posts', value: '12' },
    { label: 'Followers', value: user.followers_count.toLocaleString() },
    { label: 'Following', value: user.following_count.toLocaleString() },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
          <Pressable>
            <Settings size={24} color={colors.text} />
          </Pressable>
        </View>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <Image 
            source={{ uri: user.avatar_url || 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=200&h=200&fit=crop' }}
            style={styles.avatar}
          />
          
          <View style={styles.userInfo}>
            <View style={styles.nameRow}>
              <Text style={[styles.displayName, { color: colors.text }]}>
                {user.display_name}
              </Text>
              {user.is_verified && (
                <Text style={styles.verifiedBadge}>✓</Text>
              )}
            </View>
            
            {user.business_type && (
              <Text style={[styles.businessType, { color: colors.textSecondary }]}>
                {user.business_type}
              </Text>
            )}
            
            {user.location && (
              <Text style={[styles.location, { color: colors.textSecondary }]}>
                📍 {user.location}
              </Text>
            )}
            
            {user.bio && (
              <Text style={[styles.bio, { color: colors.text }]}>
                {user.bio}
              </Text>
            )}
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {stat.value}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Edit Profile Button */}
          <Pressable style={[styles.editButton, { backgroundColor: colors.surface }]}>
            <Text style={[styles.editButtonText, { color: colors.text }]}>
              Edit Profile
            </Text>
          </Pressable>
        </View>

        {/* Content Tabs */}
        <View style={styles.tabsContainer}>
          <Pressable
            style={[
              styles.tab,
              activeTab === 'posts' && { borderBottomColor: colors.primary }
            ]}
            onPress={() => setActiveTab('posts')}
          >
            <Heart size={18} color={activeTab === 'posts' ? colors.primary : colors.textSecondary} />
            <Text style={[
              styles.tabText,
              { color: activeTab === 'posts' ? colors.primary : colors.textSecondary }
            ]}>
              Posts
            </Text>
          </Pressable>
          
          <Pressable
            style={[
              styles.tab,
              activeTab === 'products' && { borderBottomColor: colors.primary }
            ]}
            onPress={() => setActiveTab('products')}
          >
            <ShoppingBag size={18} color={activeTab === 'products' ? colors.primary : colors.textSecondary} />
            <Text style={[
              styles.tabText,
              { color: activeTab === 'products' ? colors.primary : colors.textSecondary }
            ]}>
              Products
            </Text>
          </Pressable>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {activeTab === 'posts' && (
            <View style={styles.emptyState}>
              <Heart size={48} color={colors.textSecondary} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No posts yet
              </Text>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Share your first video to get started
              </Text>
            </View>
          )}

          {activeTab === 'products' && (
            <>
              {userProducts.length > 0 ? (
                <FlatGrid
                  itemDimension={150}
                  data={userProducts}
                  spacing={12}
                  renderItem={({ item }) => (
                    <ProductCard
                      product={item}
                      onPress={() => {}} // TODO: Navigate to product details
                    />
                  )}
                  scrollEnabled={false}
                />
              ) : (
                <View style={styles.emptyState}>
                  <ShoppingBag size={48} color={colors.textSecondary} />
                  <Text style={[styles.emptyTitle, { color: colors.text }]}>
                    No products yet
                  </Text>
                  <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                    Add products to your catalogue to start selling
                  </Text>
                </View>
              )}
            </>
          )}
        </View>

        {/* Settings */}
        <View style={[styles.settingsSection, { backgroundColor: colors.surface }]}>
          <Text style={[styles.settingsTitle, { color: colors.text }]}>Settings</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              {theme === 'light' ? (
                <Moon size={20} color={colors.text} />
              ) : (
                <Sun size={20} color={colors.text} />
              )}
              <Text style={[styles.settingText, { color: colors.text }]}>
                Dark Mode
              </Text>
            </View>
            <Switch
              value={theme === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor={colors.background}
            />
          </View>

          <Pressable style={styles.settingItem} onPress={handleLogout}>
            <View style={styles.settingLeft}>
              <LogOut size={20} color={colors.error} />
              <Text style={[styles.settingText, { color: colors.error }]}>
                Sign Out
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  profileSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignSelf: 'center',
    marginBottom: 16,
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  displayName: {
    fontSize: 20,
    fontWeight: '700',
  },
  verifiedBadge: {
    fontSize: 20,
    color: '#3B82F6',
  },
  businessType: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 14,
  },
  editButton: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignSelf: 'center',
  },
  editButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  settingsSection: {
    margin: 20,
    borderRadius: 12,
    padding: 20,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingText: {
    fontSize: 16,
    fontWeight: '500',
  },
  errorText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 50,
  },
});