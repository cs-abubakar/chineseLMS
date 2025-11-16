import { supabase } from '../config/supabase';
import { UserStatistics, StudySession } from '../types';
import { vocabularyService } from './vocabularyService';
import { examService } from './examService';
import { videoService } from './videoService';

export class AnalyticsService {
  /**
   * Get comprehensive user statistics
   */
  async getUserStatistics(userId: string): Promise<UserStatistics> {
    // Get vocabulary stats
    const vocabStats = await vocabularyService.getStudyStats(userId);

    // Get exam stats
    const examStats = await examService.getExamStats(userId);

    // Get video stats
    const videoStats = await videoService.getVideoStats(userId);

    // Get study sessions
    const sessions = await this.getStudySessions(userId);
    const totalStudyTime = sessions.reduce((sum, s) => sum + s.duration_minutes, 0);

    // Get streak
    const streak = await this.calculateStreak(userId);

    return {
      user_id: userId,
      total_words_learned: vocabStats.totalCards,
      words_mastered: vocabStats.masteredCards,
      words_in_progress: vocabStats.inProgressCards,
      current_streak_days: streak.currentStreak,
      longest_streak_days: streak.longestStreak,
      total_study_time_minutes: totalStudyTime,
      exams_completed: examStats.totalAttempts,
      average_exam_score: examStats.averageScore,
      videos_completed: videoStats.completedVideos,
    };
  }

  /**
   * Record a study session
   */
  async recordStudySession(
    userId: string,
    sessionType: 'flashcard' | 'exam' | 'video',
    durationMinutes: number,
    itemsReviewed: number = 0
  ): Promise<StudySession> {
    const { data, error } = await supabase
      .from('study_sessions')
      .insert([
        {
          user_id: userId,
          session_type: sessionType,
          duration_minutes: durationMinutes,
          items_reviewed: itemsReviewed,
          created_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get study sessions for a user
   */
  async getStudySessions(userId: string, limit: number = 100): Promise<StudySession[]> {
    const { data, error } = await supabase
      .from('study_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }

  /**
   * Calculate user's study streak
   */
  async calculateStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number }> {
    const sessions = await this.getStudySessions(userId, 365); // Last year

    if (sessions.length === 0) {
      return { currentStreak: 0, longestStreak: 0 };
    }

    // Get unique study dates
    const studyDates = Array.from(
      new Set(
        sessions.map(s => new Date(s.created_at).toISOString().split('T')[0])
      )
    ).sort().reverse();

    // Calculate current streak
    let currentStreak = 0;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (studyDates[0] === today || studyDates[0] === yesterday) {
      currentStreak = 1;
      let checkDate = new Date(studyDates[0]);

      for (let i = 1; i < studyDates.length; i++) {
        checkDate.setDate(checkDate.getDate() - 1);
        const expectedDate = checkDate.toISOString().split('T')[0];

        if (studyDates[i] === expectedDate) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    // Calculate longest streak
    let longestStreak = 1;
    let tempStreak = 1;

    for (let i = 1; i < studyDates.length; i++) {
      const prevDate = new Date(studyDates[i - 1]);
      const currDate = new Date(studyDates[i]);
      const diffDays = Math.round((prevDate.getTime() - currDate.getTime()) / 86400000);

      if (diffDays === 1) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 1;
      }
    }

    return {
      currentStreak,
      longestStreak: Math.max(longestStreak, currentStreak),
    };
  }

  /**
   * Get study statistics for a date range
   */
  async getStudyStatsByDateRange(
    userId: string,
    startDate: Date,
    endDate: Date
  ) {
    const { data, error } = await supabase
      .from('study_sessions')
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())
      .lte('created_at', endDate.toISOString());

    if (error) throw error;

    const sessions = data || [];

    return {
      totalSessions: sessions.length,
      totalMinutes: sessions.reduce((sum, s) => sum + s.duration_minutes, 0),
      flashcardSessions: sessions.filter(s => s.session_type === 'flashcard').length,
      examSessions: sessions.filter(s => s.session_type === 'exam').length,
      videoSessions: sessions.filter(s => s.session_type === 'video').length,
    };
  }

  /**
   * Get weekly study report
   */
  async getWeeklyReport(userId: string) {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);

    const stats = await this.getStudyStatsByDateRange(userId, startDate, endDate);
    const vocabStats = await vocabularyService.getStudyStats(userId);

    return {
      ...stats,
      wordsLearned: vocabStats.totalCards,
      averageMinutesPerDay: Math.round(stats.totalMinutes / 7),
    };
  }
}

export const analyticsService = new AnalyticsService();
