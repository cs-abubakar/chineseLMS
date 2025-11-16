import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { FlashCard } from '../components/FlashCard';
import { vocabularyService } from '../services/vocabularyService';
import { analyticsService } from '../services/analyticsService';
import { VocabularyItem, CardReview } from '../types';

export function FlashcardsScreen() {
  const { user, isPremium } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dueCards, setDueCards] = useState<CardReview[]>([]);
  const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
  const [sessionStartTime] = useState(Date.now());
  const [cardsReviewed, setCardsReviewed] = useState(0);

  useEffect(() => {
    if (user) {
      loadDueCards();
    }
  }, [user]);

  const loadDueCards = async () => {
    if (!user) return;

    try {
      setLoading(true);

      // Get due cards
      const due = await vocabularyService.getDueCardsForUser(user.id);

      // If no due cards, get some new cards from HSK 3
      if (due.length === 0) {
        const newVocab = await vocabularyService.getVocabularyByLevel(3, isPremium);
        const limitedVocab = newVocab.slice(0, 10); // Limit to 10 new cards per session

        // Initialize cards for user
        const newCards = await Promise.all(
          limitedVocab.map(v =>
            vocabularyService.initializeCardForUser(user.id, v.id)
          )
        );

        setDueCards(newCards);
        setVocabulary(limitedVocab);
      } else {
        // Load vocabulary for due cards
        const vocabIds = due.map(c => c.vocabulary_id);
        const vocabItems = await Promise.all(
          vocabIds.map(id => vocabularyService.getVocabularyItem(id))
        );

        setDueCards(due);
        setVocabulary(vocabItems.filter(Boolean) as VocabularyItem[]);
      }
    } catch (error) {
      console.error('Error loading due cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRateCard = async (quality: number) => {
    if (!user || currentIndex >= dueCards.length) return;

    try {
      const currentCard = dueCards[currentIndex];

      // Update card review with SM-2 algorithm
      await vocabularyService.updateCardReview(
        currentCard.id,
        quality,
        currentCard
      );

      setCardsReviewed(prev => prev + 1);

      // Move to next card
      if (currentIndex < dueCards.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        // Session complete
        await recordSession();
        setCurrentIndex(prev => prev + 1); // Show completion screen
      }
    } catch (error) {
      console.error('Error rating card:', error);
    }
  };

  const recordSession = async () => {
    if (!user) return;

    const durationMinutes = Math.round((Date.now() - sessionStartTime) / 60000);

    await analyticsService.recordStudySession(
      user.id,
      'flashcard',
      durationMinutes,
      cardsReviewed
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>{t('loading')}</Text>
      </View>
    );
  }

  // Completion screen
  if (currentIndex >= dueCards.length) {
    return (
      <View style={styles.completionContainer}>
        <Text style={styles.completionEmoji}>🎉</Text>
        <Text style={styles.completionTitle}>{t('congratulations')}</Text>
        <Text style={styles.completionText}>{t('completedToday')}</Text>
        <Text style={styles.completionSubtext}>{t('comeBackTomorrow')}</Text>

        <View style={styles.completionStats}>
          <Text style={styles.statNumber}>{cardsReviewed}</Text>
          <Text style={styles.statLabel}>{t('cards')} {t('reviewed')}</Text>
        </View>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => loadDueCards()}
        >
          <Text style={styles.homeButtonText}>{t('startStudying')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (vocabulary.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No cards available</Text>
      </View>
    );
  }

  const currentVocab = vocabulary[currentIndex];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.progress}>
          {currentIndex + 1} / {dueCards.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentIndex + 1) / dueCards.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      <FlashCard vocabulary={currentVocab} onRate={handleRateCard} />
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  progress: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
    textAlign: 'center',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498db',
  },
  completionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 24,
  },
  completionEmoji: {
    fontSize: 72,
    marginBottom: 24,
  },
  completionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  completionText: {
    fontSize: 18,
    color: '#495057',
    marginBottom: 8,
    textAlign: 'center',
  },
  completionSubtext: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 32,
    textAlign: 'center',
  },
  completionStats: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 32,
    minWidth: 200,
  },
  statNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  homeButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
  },
});
