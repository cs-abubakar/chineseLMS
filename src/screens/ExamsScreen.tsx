import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { PremiumGate } from '../components/PremiumGate';
import { examService } from '../services/examService';
import { MockExam } from '../types';

export function ExamsScreen() {
  const { user, isPremium } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [exams, setExams] = useState<MockExam[]>([]);
  const [showPremiumGate, setShowPremiumGate] = useState(false);

  useEffect(() => {
    if (user) {
      loadExams();
    }
  }, [user]);

  const loadExams = async () => {
    if (!user) return;

    try {
      setLoading(true);
      // Load HSK 3 exams
      const hsk3Exams = await examService.getExamsByLevel(3, isPremium);
      setExams(hsk3Exams);
    } catch (error) {
      console.error('Error loading exams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExamPress = (exam: MockExam) => {
    if (!exam.is_free && !isPremium) {
      setShowPremiumGate(true);
      return;
    }

    // Navigate to exam (would need navigation setup)
    console.log('Start exam:', exam.id);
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
        <Text style={styles.title}>{t('mockExams')}</Text>
        <Text style={styles.subtitle}>HSK 3 {t('exams')}</Text>
      </View>

      <View style={styles.examsList}>
        {exams.map((exam) => (
          <TouchableOpacity
            key={exam.id}
            style={styles.examCard}
            onPress={() => handleExamPress(exam)}
          >
            <View style={styles.examHeader}>
              <View>
                <Text style={styles.examTitle}>{exam.title}</Text>
                <Text style={styles.examInfo}>
                  {exam.total_questions} {t('questions')} • {exam.duration_minutes} {t('minutes')}
                </Text>
              </View>
              {!exam.is_free && !isPremium && (
                <View style={styles.lockBadge}>
                  <Text style={styles.lockIcon}>🔒</Text>
                </View>
              )}
            </View>

            <View style={styles.examFooter}>
              <Text style={styles.passingScore}>
                {t('passingScore')}: {exam.passing_score}%
              </Text>
              <Text style={styles.takeExamText}>{t('takeExam')} →</Text>
            </View>
          </TouchableOpacity>
        ))}

        {exams.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No exams available</Text>
          </View>
        )}
      </View>

      <PremiumGate
        visible={showPremiumGate}
        onClose={() => setShowPremiumGate(false)}
        onUpgrade={() => {
          setShowPremiumGate(false);
          // Navigate to premium upgrade screen
        }}
      />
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
  examsList: {
    padding: 16,
  },
  examCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  examHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  examTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  examInfo: {
    fontSize: 14,
    color: '#666',
  },
  lockBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    fontSize: 20,
  },
  examFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  passingScore: {
    fontSize: 14,
    color: '#666',
  },
  takeExamText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3498db',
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
