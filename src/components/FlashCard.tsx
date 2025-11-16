import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { VocabularyItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface FlashCardProps {
  vocabulary: VocabularyItem;
  onRate: (quality: number) => void;
}

const { width } = Dimensions.get('window');

export function FlashCard({ vocabulary, onRate }: FlashCardProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const { t, isRTL } = useLanguage();

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleRate = (quality: number) => {
    onRate(quality);
    setShowAnswer(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Front of card - Always visible */}
        <View style={styles.cardFront}>
          <Text style={styles.chinese}>{vocabulary.simplified}</Text>
          <Text style={styles.traditional}>{vocabulary.traditional}</Text>
          {showAnswer && (
            <>
              <Text style={styles.pinyin}>{vocabulary.pinyin}</Text>
              <Text style={[styles.meaning, isRTL && styles.rtl]}>
                {vocabulary.meaning_urdu}
              </Text>
              <Text style={styles.meaningSecondary}>{vocabulary.meaning_english}</Text>

              {/* Radical Information */}
              <View style={styles.radicalSection}>
                <Text style={styles.sectionTitle}>{t('radical')}:</Text>
                <Text style={styles.radical}>
                  {vocabulary.radical} ({vocabulary.radical_meaning})
                </Text>
                <Text style={styles.strokeCount}>
                  {t('strokeCount')}: {vocabulary.stroke_count}
                </Text>
              </View>

              {/* Character Decomposition */}
              {vocabulary.decomposition && vocabulary.decomposition.length > 0 && (
                <View style={styles.decompositionSection}>
                  <Text style={styles.sectionTitle}>{t('decomposition')}:</Text>
                  <View style={styles.decompositionParts}>
                    {vocabulary.decomposition.map((part, index) => (
                      <Text key={index} style={styles.decompositionPart}>
                        {part}
                      </Text>
                    ))}
                  </View>
                </View>
              )}

              {/* Example Sentence */}
              <View style={styles.exampleSection}>
                <Text style={styles.sectionTitle}>{t('exampleSentence')}:</Text>
                <Text style={styles.exampleChinese}>
                  {vocabulary.example_sentence_chinese}
                </Text>
                <Text style={styles.examplePinyin}>
                  {vocabulary.example_sentence_pinyin}
                </Text>
                <Text style={[styles.exampleUrdu, isRTL && styles.rtl]}>
                  {vocabulary.example_sentence_urdu}
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Action buttons */}
        {!showAnswer ? (
          <TouchableOpacity style={styles.showButton} onPress={handleShowAnswer}>
            <Text style={styles.showButtonText}>{t('showAnswer')}</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.ratingSection}>
            <Text style={styles.ratingTitle}>{t('rateYourRecall')}</Text>
            <View style={styles.ratingButtons}>
              <TouchableOpacity
                style={[styles.ratingButton, styles.ratingAgain]}
                onPress={() => handleRate(1)}
              >
                <Text style={styles.ratingButtonText}>{t('again')}</Text>
                <Text style={styles.ratingSubtext}>0-1</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.ratingButton, styles.ratingHard]}
                onPress={() => handleRate(3)}
              >
                <Text style={styles.ratingButtonText}>{t('hard')}</Text>
                <Text style={styles.ratingSubtext}>2-3</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.ratingButton, styles.ratingGood]}
                onPress={() => handleRate(4)}
              >
                <Text style={styles.ratingButtonText}>{t('good')}</Text>
                <Text style={styles.ratingSubtext}>4</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.ratingButton, styles.ratingPerfect]}
                onPress={() => handleRate(5)}
              >
                <Text style={styles.ratingButtonText}>{t('perfect')}</Text>
                <Text style={styles.ratingSubtext}>5</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: width - 40,
    minHeight: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardFront: {
    alignItems: 'center',
    flex: 1,
  },
  chinese: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  traditional: {
    fontSize: 32,
    color: '#666',
    marginBottom: 16,
  },
  pinyin: {
    fontSize: 24,
    color: '#e74c3c',
    marginBottom: 8,
  },
  meaning: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
    textAlign: 'center',
  },
  meaningSecondary: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 16,
  },
  rtl: {
    writingDirection: 'rtl',
    textAlign: 'right',
  },
  radicalSection: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    width: '100%',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 4,
  },
  radical: {
    fontSize: 16,
    color: '#212529',
  },
  strokeCount: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 4,
  },
  decompositionSection: {
    marginTop: 12,
    width: '100%',
  },
  decompositionParts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  decompositionPart: {
    fontSize: 24,
    color: '#3498db',
    marginRight: 8,
    marginBottom: 4,
  },
  exampleSection: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#e8f4f8',
    borderRadius: 8,
    width: '100%',
  },
  exampleChinese: {
    fontSize: 18,
    color: '#1a1a1a',
    marginBottom: 4,
  },
  examplePinyin: {
    fontSize: 14,
    color: '#e74c3c',
    marginBottom: 4,
  },
  exampleUrdu: {
    fontSize: 14,
    color: '#2c3e50',
  },
  showButton: {
    backgroundColor: '#3498db',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  showButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  ratingSection: {
    marginTop: 16,
  },
  ratingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 12,
    textAlign: 'center',
  },
  ratingButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ratingButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  ratingAgain: {
    backgroundColor: '#e74c3c',
  },
  ratingHard: {
    backgroundColor: '#f39c12',
  },
  ratingGood: {
    backgroundColor: '#3498db',
  },
  ratingPerfect: {
    backgroundColor: '#2ecc71',
  },
  ratingButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  ratingSubtext: {
    color: '#fff',
    fontSize: 10,
    marginTop: 2,
  },
});
