import { supabase } from '../config/supabase';
import { VideoLecture, VideoProgress } from '../types';

export class VideoService {
  /**
   * Get all video lectures for a specific HSK level
   */
  async getVideosByLevel(hskLevel: number, isPremium: boolean): Promise<VideoLecture[]> {
    let query = supabase
      .from('video_lectures')
      .select('*')
      .eq('hsk_level', hskLevel)
      .order('order');

    if (!isPremium) {
      query = query.eq('is_free', true);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  }

  /**
   * Get a specific video lecture
   */
  async getVideo(videoId: string): Promise<VideoLecture | null> {
    const { data, error } = await supabase
      .from('video_lectures')
      .select('*')
      .eq('id', videoId)
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get user's progress for a video
   */
  async getVideoProgress(userId: string, videoId: string): Promise<VideoProgress | null> {
    const { data, error } = await supabase
      .from('video_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('video_id', videoId)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows
    return data;
  }

  /**
   * Update video progress
   */
  async updateVideoProgress(
    userId: string,
    videoId: string,
    progressSeconds: number,
    completed: boolean = false
  ): Promise<VideoProgress> {
    const existing = await this.getVideoProgress(userId, videoId);

    if (existing) {
      // Update existing progress
      const { data, error } = await supabase
        .from('video_progress')
        .update({
          progress_seconds: progressSeconds,
          completed,
          last_watched_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      // Create new progress record
      const { data, error } = await supabase
        .from('video_progress')
        .insert([
          {
            user_id: userId,
            video_id: videoId,
            progress_seconds: progressSeconds,
            completed,
            last_watched_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  }

  /**
   * Get all video progress for a user
   */
  async getUserVideoProgress(userId: string): Promise<VideoProgress[]> {
    const { data, error } = await supabase
      .from('video_progress')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return data || [];
  }

  /**
   * Get video statistics for a user
   */
  async getVideoStats(userId: string) {
    const progress = await this.getUserVideoProgress(userId);

    const completedVideos = progress.filter(p => p.completed).length;
    const totalWatchTime = progress.reduce((sum, p) => sum + p.progress_seconds, 0);

    return {
      completedVideos,
      totalWatchTimeMinutes: Math.round(totalWatchTime / 60),
      videosInProgress: progress.filter(p => !p.completed && p.progress_seconds > 0).length,
    };
  }

  /**
   * Mark video as completed
   */
  async markVideoCompleted(userId: string, videoId: string): Promise<VideoProgress> {
    const video = await this.getVideo(videoId);
    if (!video) throw new Error('Video not found');

    const totalSeconds = video.duration_minutes * 60;
    return await this.updateVideoProgress(userId, videoId, totalSeconds, true);
  }
}

export const videoService = new VideoService();
