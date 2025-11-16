import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { PremiumGate } from '../components/PremiumGate';
import { videoService } from '../services/videoService';
import { VideoLecture } from '../types';

export function VideosScreen() {
  const { user, isPremium } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState<VideoLecture[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoLecture | null>(null);
  const [showPremiumGate, setShowPremiumGate] = useState(false);

  useEffect(() => {
    if (user) {
      loadVideos();
    }
  }, [user]);

  const loadVideos = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const hsk3Videos = await videoService.getVideosByLevel(3, isPremium);
      setVideos(hsk3Videos);
    } catch (error) {
      console.error('Error loading videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoPress = (video: VideoLecture) => {
    if (!video.is_free && !isPremium) {
      setShowPremiumGate(true);
      return;
    }

    setSelectedVideo(video);
  };

  const handleVideoStateChange = async (state: string) => {
    if (!user || !selectedVideo) return;

    if (state === 'ended') {
      await videoService.markVideoCompleted(user.id, selectedVideo.id);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>{t('loading')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {selectedVideo ? (
        <View style={styles.playerContainer}>
          <View style={styles.playerHeader}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setSelectedVideo(null)}
            >
              <Text style={styles.backButtonText}>← {t('back')}</Text>
            </TouchableOpacity>
          </View>

          <YoutubePlayer
            height={220}
            videoId={selectedVideo.youtube_video_id}
            onChangeState={handleVideoStateChange}
          />

          <View style={styles.videoDetails}>
            <Text style={styles.videoTitle}>{selectedVideo.title_urdu}</Text>
            <Text style={styles.videoTitleEn}>{selectedVideo.title_english}</Text>
            <Text style={styles.videoDuration}>
              {t('duration')}: {selectedVideo.duration_minutes} {t('minutes')}
            </Text>
            {selectedVideo.description_urdu && (
              <Text style={styles.videoDescription}>
                {selectedVideo.description_urdu}
              </Text>
            )}
          </View>
        </View>
      ) : (
        <ScrollView style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>{t('videoLectures')}</Text>
            <Text style={styles.subtitle}>HSK 3 {t('videos')}</Text>
          </View>

          <View style={styles.videosList}>
            {videos.map((video) => (
              <TouchableOpacity
                key={video.id}
                style={styles.videoCard}
                onPress={() => handleVideoPress(video)}
              >
                <View style={styles.thumbnail}>
                  <Text style={styles.playIcon}>▶</Text>
                  {!video.is_free && !isPremium && (
                    <View style={styles.lockOverlay}>
                      <Text style={styles.lockIcon}>🔒</Text>
                    </View>
                  )}
                </View>

                <View style={styles.videoInfo}>
                  <Text style={styles.videoCardTitle}>{video.title_urdu}</Text>
                  <Text style={styles.videoCardTitleEn}>{video.title_english}</Text>
                  <View style={styles.videoMeta}>
                    <Text style={styles.videoMetaText}>
                      {video.duration_minutes} {t('minutes')}
                    </Text>
                    <Text style={styles.videoMetaText}>• {video.topic}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}

            {videos.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No videos available</Text>
              </View>
            )}
          </View>
        </ScrollView>
      )}

      <PremiumGate
        visible={showPremiumGate}
        onClose={() => setShowPremiumGate(false)}
        onUpgrade={() => {
          setShowPremiumGate(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  videosList: {
    padding: 16,
  },
  videoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  thumbnail: {
    height: 180,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  playIcon: {
    fontSize: 48,
    color: '#fff',
  },
  lockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    fontSize: 32,
  },
  videoInfo: {
    padding: 16,
  },
  videoCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  videoCardTitleEn: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  videoMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoMetaText: {
    fontSize: 12,
    color: '#999',
    marginRight: 8,
  },
  playerContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  playerHeader: {
    backgroundColor: '#1a1a1a',
    padding: 16,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  videoDetails: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  videoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  videoTitleEn: {
    fontSize: 18,
    color: '#666',
    marginBottom: 12,
  },
  videoDuration: {
    fontSize: 14,
    color: '#999',
    marginBottom: 16,
  },
  videoDescription: {
    fontSize: 16,
    color: '#495057',
    lineHeight: 24,
  },
  emptyContainer: {
    padding: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});
