import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Hash, Users, ShoppingBag } from 'lucide-react-native';
import { FlatGrid } from 'react-native-super-grid';
import ProductCard from '@/components/ProductCard';
import { useTheme } from '@/contexts/ThemeContext';
import { demoApi } from '@/lib/demoApi';
import { User, Product, Video } from '@/types/database';

const categories = [
  { id: 'food', name: 'Food', icon: '🍕' },
  { id: 'fashion', name: 'Fashion', icon: '👕' },
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'home', name: 'Home', icon: '🏠' },
  { id: 'beauty', name: 'Beauty', icon: '💄' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
];

const trendingHashtags = [
  '#freshpeppers', '#handmade', '#ankara', '#organic', '#fashion',
  '#spicy', '#leather', '#style', '#fresh', '#craftsmanship'
];

export default function SearchScreen() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{
    users: User[];
    products: Product[];
    videos: Video[];
  }>({ users: [], products: [], videos: [] });
  const [activeTab, setActiveTab] = useState<'all' | 'users' | 'products' | 'videos'>('all');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchQuery.trim()) {
      handleSearch();
    } else {
      setSearchResults({ users: [], products: [], videos: [] });
    }
  }, [searchQuery]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    try {
      const results = await demoApi.search(searchQuery.trim());
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const renderSearchInput = () => (
    <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
      <Search size={20} color={colors.textSecondary} />
      <TextInput
        style={[styles.searchInput, { color: colors.text }]}
        placeholder="Search users, products, hashtags..."
        placeholderTextColor={colors.textSecondary}
        value={searchQuery}
        onChangeText={setSearchQuery}
        returnKeyType="search"
        onSubmitEditing={handleSearch}
      />
    </View>
  );

  const renderCategories = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Categories</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map((category) => (
          <Pressable
            key={category.id}
            style={[styles.categoryCard, { backgroundColor: colors.surface }]}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={[styles.categoryName, { color: colors.text }]}>
              {category.name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );

  const renderTrendingHashtags = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Trending</Text>
      <View style={styles.hashtagsContainer}>
        {trendingHashtags.map((hashtag, index) => (
          <Pressable
            key={index}
            style={[styles.hashtagChip, { backgroundColor: colors.surface }]}
            onPress={() => setSearchQuery(hashtag)}
          >
            <Hash size={14} color={colors.accent} />
            <Text style={[styles.hashtagText, { color: colors.text }]}>
              {hashtag.replace('#', '')}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  const renderSearchTabs = () => (
    <View style={styles.tabsContainer}>
      {[
        { key: 'all', label: 'All' },
        { key: 'users', label: 'Users' },
        { key: 'products', label: 'Products' },
        { key: 'videos', label: 'Videos' },
      ].map(tab => (
        <Pressable
          key={tab.key}
          style={[
            styles.tab,
            { 
              backgroundColor: activeTab === tab.key ? colors.primary : colors.surface,
            }
          ]}
          onPress={() => setActiveTab(tab.key as any)}
        >
          <Text
            style={[
              styles.tabText,
              { 
                color: activeTab === tab.key ? colors.background : colors.text 
              }
            ]}
          >
            {tab.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  const renderSearchResults = () => {
    if (isSearching) {
      return (
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
          Searching...
        </Text>
      );
    }

    if (!searchQuery.trim()) {
      return null;
    }

    const hasResults = searchResults.users.length > 0 || 
                     searchResults.products.length > 0 || 
                     searchResults.videos.length > 0;

    if (!hasResults) {
      return (
        <Text style={[styles.noResultsText, { color: colors.textSecondary }]}>
          No results found for "{searchQuery}"
        </Text>
      );
    }

    return (
      <View style={styles.resultsContainer}>
        {(activeTab === 'all' || activeTab === 'products') && searchResults.products.length > 0 && (
          <View style={styles.resultSection}>
            <View style={styles.resultHeader}>
              <ShoppingBag size={18} color={colors.text} />
              <Text style={[styles.resultSectionTitle, { color: colors.text }]}>
                Products ({searchResults.products.length})
              </Text>
            </View>
            <FlatGrid
              itemDimension={150}
              data={activeTab === 'products' ? searchResults.products : searchResults.products.slice(0, 4)}
              spacing={12}
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  onPress={() => {}} // TODO: Navigate to product
                />
              )}
              scrollEnabled={false}
            />
          </View>
        )}

        {(activeTab === 'all' || activeTab === 'users') && searchResults.users.length > 0 && (
          <View style={styles.resultSection}>
            <View style={styles.resultHeader}>
              <Users size={18} color={colors.text} />
              <Text style={[styles.resultSectionTitle, { color: colors.text }]}>
                Users ({searchResults.users.length})
              </Text>
            </View>
            {(activeTab === 'users' ? searchResults.users : searchResults.users.slice(0, 3)).map((user) => (
              <Pressable
                key={user.id}
                style={[styles.userResult, { backgroundColor: colors.surface }]}
              >
                <View style={styles.userInfo}>
                  <Text style={[styles.userName, { color: colors.text }]}>
                    {user.display_name}
                  </Text>
                  {user.business_type && (
                    <Text style={[styles.userBusiness, { color: colors.textSecondary }]}>
                      {user.business_type}
                    </Text>
                  )}
                  <Text style={[styles.userFollowers, { color: colors.textSecondary }]}>
                    {user.followers_count} followers
                  </Text>
                </View>
                <Pressable style={[styles.followButton, { backgroundColor: colors.accent }]}>
                  <Text style={styles.followButtonText}>Follow</Text>
                </Pressable>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        {renderSearchInput()}
        {searchQuery.trim() ? renderSearchTabs() : null}
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {searchQuery.trim() ? (
          renderSearchResults()
        ) : (
          <>
            {renderCategories()}
            {renderTrendingHashtags()}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  categoriesContainer: {
    gap: 12,
  },
  categoryCard: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    minWidth: 80,
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
  },
  hashtagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  hashtagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  hashtagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  resultsContainer: {
    paddingHorizontal: 20,
  },
  resultSection: {
    marginBottom: 24,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  resultSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  userResult: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  userBusiness: {
    fontSize: 13,
    marginBottom: 2,
  },
  userFollowers: {
    fontSize: 12,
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
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 40,
  },
  noResultsText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 40,
    paddingHorizontal: 20,
  },
});