import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { StatCard } from '../components/StatCard';
import { analyticsService } from '../services/analyticsService';
import { UserStatistics, Language } from '../types';

export function ProfileScreen() {
  const { user, userProfile, signOut, isPremium } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<UserStatistics | null>(null);

  useEffect(() => {
    if (user) {
      loadStats();
    }
  }, [user]);

  const loadStats = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const userStats = await analyticsService.getUserStatistics(user.id);
      setStats(userStats);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      t('signOut'),
      'Are you sure you want to sign out?',
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('signOut'),
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  const handleLanguageChange = async (lang: Language) => {
    await setLanguage(lang);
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
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>👤</Text>
        </View>
        <Text style={styles.name}>{userProfile?.full_name || 'User'}</Text>
        <Text style={styles.email}>{user?.email || ''}</Text>

        {isPremium ? (
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumText}>⭐ Premium Member</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.upgradeButton}
            onPress={() => {/* Navigate to upgrade screen */}}
          >
            <Text style={styles.upgradeButtonText}>{t('upgradeToPremium')}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('statistics')}</Text>

        <StatCard
          title={t('totalStudyTime')}
          value={`${stats?.total_study_time_minutes || 0} ${t('minutes')}`}
          icon="⏱️"
          color="#3498db"
        />

        <StatCard
          title={t('wordsLearned')}
          value={stats?.total_words_learned || 0}
          icon="📚"
          color="#2ecc71"
        />

        <StatCard
          title={t('wordsMastered')}
          value={stats?.words_mastered || 0}
          icon="✅"
          color="#9b59b6"
        />

        <StatCard
          title={t('currentStreak')}
          value={`${stats?.current_streak_days || 0} ${t('days')}`}
          icon="🔥"
          color="#e74c3c"
        />

        <StatCard
          title={t('longestStreak')}
          value={`${stats?.longest_streak_days || 0} ${t('days')}`}
          icon="🏆"
          color="#f39c12"
        />

        <StatCard
          title={t('examsCompleted')}
          value={stats?.exams_completed || 0}
          icon="📝"
          color="#1abc9c"
        />

        <StatCard
          title={t('averageScore')}
          value={`${stats?.average_exam_score || 0}%`}
          icon="📊"
          color="#34495e"
        />

        <StatCard
          title={t('videosCompleted')}
          value={stats?.videos_completed || 0}
          icon="🎥"
          color="#e67e22"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Language / زبان</Text>

        <View style={styles.languageButtons}>
          <TouchableOpacity
            style={[
              styles.languageButton,
              language === 'en' && styles.languageButtonActive,
            ]}
            onPress={() => handleLanguageChange('en')}
          >
            <Text
              style={[
                styles.languageButtonText,
                language === 'en' && styles.languageButtonTextActive,
              ]}
            >
              English
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.languageButton,
              language === 'ur' && styles.languageButtonActive,
            ]}
            onPress={() => handleLanguageChange('ur')}
          >
            <Text
              style={[
                styles.languageButtonText,
                language === 'ur' && styles.languageButtonTextActive,
              ]}
            >
              اردو
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutButtonText}>{t('signOut')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Chinese LMS v1.0.0</Text>
        <Text style={styles.footerText}>Made with ❤️ for Pakistani students</Text>
      </View>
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
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    fontSize: 40,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  premiumBadge: {
    backgroundColor: '#f39c12',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  premiumText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  upgradeButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  upgradeButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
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
  languageButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  languageButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  languageButtonActive: {
    borderColor: '#3498db',
    backgroundColor: '#e8f4f8',
  },
  languageButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  languageButtonTextActive: {
    color: '#3498db',
  },
  signOutButton: {
    backgroundColor: '#e74c3c',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  signOutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
});
