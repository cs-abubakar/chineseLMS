import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { StatCard } from '../components/StatCard';
import { analyticsService } from '../services/analyticsService';
import { vocabularyService } from '../services/vocabularyService';
import { UserStatistics } from '../types';

export function HomeScreen() {
  const navigation = useNavigation();
  const { user, isPremium } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<UserStatistics | null>(null);
  const [dueCards, setDueCards] = useState(0);

  useEffect(() => {
    if (user) {
      loadStats();
    }
  }, [user]);

  const loadStats = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const [userStats, vocabStats] = await Promise.all([
        analyticsService.getUserStatistics(user.id),
        vocabularyService.getStudyStats(user.id),
      ]);

      setStats(userStats);
      setDueCards(vocabStats.dueToday);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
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
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>{t('welcome')}</Text>
        <Text style={styles.subtitle}>{user?.email || ''}</Text>
        {!isPremium && (
          <TouchableOpacity
            style={styles.premiumBadge}
            onPress={() => navigation.navigate('Profile' as never)}
          >
            <Text style={styles.premiumText}>⭐ {t('upgradeToPremium')}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('yourProgress')}</Text>

        <StatCard
          title={t('wordsLearned')}
          value={stats?.total_words_learned || 0}
          icon="📚"
          color="#3498db"
        />

        <StatCard
          title={t('wordsMastered')}
          value={stats?.words_mastered || 0}
          icon="✅"
          color="#2ecc71"
        />

        <StatCard
          title={t('currentStreak')}
          value={`${stats?.current_streak_days || 0} ${t('days')}`}
          icon="🔥"
          color="#e74c3c"
        />

        <StatCard
          title={t('dueToday')}
          value={`${dueCards} ${t('cards')}`}
          icon="📝"
          color="#f39c12"
        />
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Flashcards' as never)}
        >
          <Text style={styles.actionButtonIcon}>📚</Text>
          <Text style={styles.actionButtonText}>
            {dueCards > 0 ? t('continueStudying') : t('startStudying')}
          </Text>
          {dueCards > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{dueCards}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.actionButtonSecondary]}
          onPress={() => navigation.navigate('Exams' as never)}
        >
          <Text style={styles.actionButtonIcon}>📝</Text>
          <Text style={styles.actionButtonText}>{t('takeExam')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.actionButtonSecondary]}
          onPress={() => navigation.navigate('Videos' as never)}
        >
          <Text style={styles.actionButtonIcon}>🎥</Text>
          <Text style={styles.actionButtonText}>{t('watchVideo')}</Text>
        </TouchableOpacity>
      </View>

      {stats && (
        <View style={styles.additionalStats}>
          <Text style={styles.sectionTitle}>{t('statistics')}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.exams_completed}</Text>
              <Text style={styles.statLabel}>{t('examsCompleted')}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.average_exam_score}%</Text>
              <Text style={styles.statLabel}>{t('averageScore')}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.videos_completed}</Text>
              <Text style={styles.statLabel}>{t('videosCompleted')}</Text>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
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
    backgroundColor: '#3498db',
    padding: 24,
    paddingTop: 48,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#ecf0f1',
  },
  premiumBadge: {
    backgroundColor: '#f39c12',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    alignSelf: 'flex-start',
  },
  premiumText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  quickActions: {
    padding: 16,
  },
  actionButton: {
    backgroundColor: '#3498db',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    position: 'relative',
  },
  actionButtonSecondary: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  actionButtonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  badge: {
    backgroundColor: '#e74c3c',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 24,
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  additionalStats: {
    padding: 16,
    paddingBottom: 32,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});
