import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, Image as ImageIcon, Hash, Tag, X } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';

export default function CreateScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [currentHashtag, setCurrentHashtag] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const addHashtag = () => {
    if (currentHashtag.trim() && !hashtags.includes(currentHashtag.trim())) {
      setHashtags([...hashtags, currentHashtag.trim()]);
      setCurrentHashtag('');
    }
  };

  const removeHashtag = (tagToRemove: string) => {
    setHashtags(hashtags.filter(tag => tag !== tagToRemove));
  };

  const handlePost = () => {
    if (!caption.trim()) {
      Alert.alert('Error', 'Please add a caption for your post');
      return;
    }

    // Demo success
    Alert.alert(
      'Success!',
      'Your post has been created successfully!',
      [
        {
          text: 'OK',
          onPress: () => {
            setCaption('');
            setHashtags([]);
            setCurrentHashtag('');
            setSelectedProducts([]);
          }
        }
      ]
    );
  };

  if (!user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>
          Please login to create posts
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Create Post</Text>
        <Pressable 
          style={[styles.postButton, { backgroundColor: colors.primary }]}
          onPress={handlePost}
        >
          <Text style={[styles.postButtonText, { color: colors.background }]}>
            Post
          </Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Media Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Media</Text>
          <View style={styles.mediaButtons}>
            <Pressable 
              style={[styles.mediaButton, { backgroundColor: colors.surface }]}
              onPress={() => Alert.alert('Demo Mode', 'Camera functionality will be available in production')}
            >
              <Camera size={24} color={colors.text} />
              <Text style={[styles.mediaButtonText, { color: colors.text }]}>
                Camera
              </Text>
            </Pressable>
            
            <Pressable 
              style={[styles.mediaButton, { backgroundColor: colors.surface }]}
              onPress={() => Alert.alert('Demo Mode', 'Gallery functionality will be available in production')}
            >
              <ImageIcon size={24} color={colors.text} />
              <Text style={[styles.mediaButtonText, { color: colors.text }]}>
                Gallery
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Caption */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Caption</Text>
          <TextInput
            style={[styles.captionInput, { 
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: colors.border
            }]}
            placeholder="Write a caption for your post..."
            placeholderTextColor={colors.textSecondary}
            value={caption}
            onChangeText={setCaption}
            multiline
            maxLength={500}
          />
          <Text style={[styles.characterCount, { color: colors.textSecondary }]}>
            {caption.length}/500
          </Text>
        </View>

        {/* Hashtags */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Hashtags</Text>
          <View style={[styles.hashtagInput, { backgroundColor: colors.surface }]}>
            <Hash size={20} color={colors.textSecondary} />
            <TextInput
              style={[styles.hashtagTextInput, { color: colors.text }]}
              placeholder="Add hashtag..."
              placeholderTextColor={colors.textSecondary}
              value={currentHashtag}
              onChangeText={setCurrentHashtag}
              onSubmitEditing={addHashtag}
              returnKeyType="done"
            />
            <Pressable 
              style={[styles.addHashtagButton, { backgroundColor: colors.accent }]}
              onPress={addHashtag}
            >
              <Text style={styles.addHashtagButtonText}>Add</Text>
            </Pressable>
          </View>
          
          {hashtags.length > 0 && (
            <View style={styles.hashtagsList}>
              {hashtags.map((tag, index) => (
                <View key={index} style={[styles.hashtagChip, { backgroundColor: colors.accent + '20' }]}>
                  <Text style={[styles.hashtagChipText, { color: colors.accent }]}>
                    #{tag}
                  </Text>
                  <Pressable onPress={() => removeHashtag(tag)}>
                    <X size={16} color={colors.accent} />
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Tag Products */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Tag Products</Text>
          <Pressable 
            style={[styles.tagProductsButton, { backgroundColor: colors.surface }]}
            onPress={() => Alert.alert('Demo Mode', 'Product tagging will be available in production')}
          >
            <Tag size={20} color={colors.text} />
            <Text style={[styles.tagProductsText, { color: colors.text }]}>
              Tag products from your catalogue
            </Text>
          </Pressable>
          
          {selectedProducts.length > 0 && (
            <Text style={[styles.selectedProductsText, { color: colors.textSecondary }]}>
              {selectedProducts.length} product(s) selected
            </Text>
          )}
        </View>

        {/* Creator Tips */}
        <View style={[styles.tipsSection, { backgroundColor: colors.surface }]}>
          <Text style={[styles.tipsTitle, { color: colors.text }]}>Tips for better engagement</Text>
          <Text style={[styles.tipsText, { color: colors.textSecondary }]}>
            • Use relevant hashtags to reach more people{'\n'}
            • Tag your products to drive sales{'\n'}
            • Add a compelling caption that tells a story{'\n'}
            • Post when your audience is most active
          </Text>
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
    fontSize: 20,
    fontWeight: '700',
  },
  postButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  mediaButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  mediaButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderRadius: 12,
    gap: 8,
  },
  mediaButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  captionInput: {
    minHeight: 120,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  characterCount: {
    textAlign: 'right',
    fontSize: 12,
    marginTop: 4,
  },
  hashtagInput: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 8,
  },
  hashtagTextInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  addHashtagButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  addHashtagButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  hashtagsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  hashtagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  hashtagChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tagProductsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
  },
  tagProductsText: {
    fontSize: 16,
  },
  selectedProductsText: {
    marginTop: 8,
    fontSize: 12,
  },
  tipsSection: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 40,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    lineHeight: 20,
  },
  errorText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 50,
  },
});