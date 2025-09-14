import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Pressable, Image } from 'react-native';
import { Heart, MessageCircle, Share, Bookmark, Play } from 'lucide-react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withSequence 
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { Video as VideoType } from '@/types/database';

const { width: screenWidth } = Dimensions.get('window');

interface VideoPlayerProps {
  video: VideoType;
  isActive: boolean;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  onBookmark: () => void;
}

export default function VideoPlayer({ 
  video, 
  isActive, 
  onLike, 
  onComment, 
  onShare, 
  onBookmark 
}: VideoPlayerProps) {
  const { colors } = useTheme();
  const [isLiked, setIsLiked] = useState(video.is_liked || false);
  const [likesCount, setLikesCount] = useState(video.likes);
  
  const likeScale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const handleLike = async () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikesCount(prev => newLikedState ? prev + 1 : prev - 1);

    // Animate like button
    likeScale.value = withSequence(
      withSpring(1.2, { duration: 150 }),
      withSpring(1, { duration: 150 })
    );

    if (newLikedState) {
      heartScale.value = withSequence(
        withSpring(1.5, { duration: 300 }),
        withSpring(0, { duration: 200 })
      );
    }

    onLike();
  };

  const likeButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: likeScale.value }],
  }));

  const heartAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
    opacity: heartScale.value,
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      {/* Video Thumbnail with Play Button */}
      <View style={styles.videoContainer}>
        <Image 
          source={{ uri: video.thumbnail_url }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        <View style={styles.playOverlay}>
          <Play size={48} color="white" fill="white" />
        </View>
      </View>

      {/* Floating heart animation */}
      <Animated.View style={[styles.floatingHeart, heartAnimationStyle]}>
        <Heart size={80} color="#FF4458" fill="#FF4458" />
      </Animated.View>

      {/* Action buttons */}
      <View style={styles.actionsContainer}>
        <Animated.View style={likeButtonStyle}>
          <Pressable style={styles.actionButton} onPress={handleLike}>
            <Heart 
              size={24} 
              color={isLiked ? '#FF4458' : colors.text} 
              fill={isLiked ? '#FF4458' : 'transparent'} 
            />
            <Animated.Text style={[styles.actionText, { color: colors.text }]}>
              {likesCount > 999 ? `${Math.floor(likesCount / 1000)}K` : likesCount}
            </Animated.Text>
          </Pressable>
        </Animated.View>

        <Pressable style={styles.actionButton} onPress={onComment}>
          <MessageCircle size={24} color={colors.text} />
          <Animated.Text style={[styles.actionText, { color: colors.text }]}>
            {video.comments_count}
          </Animated.Text>
        </Pressable>

        <Pressable style={styles.actionButton} onPress={onShare}>
          <Share size={24} color={colors.text} />
        </Pressable>

        <Pressable style={styles.actionButton} onPress={onBookmark}>
          <Bookmark 
            size={24} 
            color={colors.text} 
            fill={video.is_bookmarked ? colors.text : 'transparent'} 
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 16,
  },
  videoContainer: {
    position: 'relative',
  },
  thumbnail: {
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
  actionsContainer: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    gap: 16,
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    padding: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  floatingHeart: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -40,
    marginLeft: -40,
    zIndex: 10,
  },
});