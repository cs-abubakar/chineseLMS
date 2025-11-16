import { supabase } from '../config/supabase';
import { VocabularyItem, CardReview } from '../types';
import { calculateSM2, getDueCards, getNextReviewDate, initializeCard } from './sm2Algorithm';

export class VocabularyService {
  /**
   * Get vocabulary items by HSK level
   */
  async getVocabularyByLevel(hskLevel: number, isPremium: boolean): Promise<VocabularyItem[]> {
    let query = supabase
      .from('vocabulary')
      .select('*')
      .eq('hsk_level', hskLevel)
      .order('id');

    // If not premium, only show free items
    if (!isPremium) {
      query = query.eq('is_free', true);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  }

  /**
   * Get a single vocabulary item
   */
  async getVocabularyItem(id: string): Promise<VocabularyItem | null> {
    const { data, error } = await supabase
      .from('vocabulary')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get user's card reviews
   */
  async getUserCardReviews(userId: string): Promise<CardReview[]> {
    const { data, error } = await supabase
      .from('card_reviews')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return data || [];
  }

  /**
   * Get cards due for review today
   */
  async getDueCardsForUser(userId: string): Promise<CardReview[]> {
    const reviews = await this.getUserCardReviews(userId);
    return getDueCards(reviews);
  }

  /**
   * Initialize a card for a user (first time seeing it)
   */
  async initializeCardForUser(userId: string, vocabularyId: string): Promise<CardReview> {
    const initial = initializeCard();
    const nextReviewDate = new Date(); // Review immediately

    const { data, error } = await supabase
      .from('card_reviews')
      .insert([
        {
          user_id: userId,
          vocabulary_id: vocabularyId,
          ease_factor: initial.easeFactor,
          interval: initial.interval,
          repetitions: initial.repetitions,
          next_review_date: nextReviewDate.toISOString(),
          last_reviewed_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update card review after user response
   */
  async updateCardReview(
    reviewId: string,
    quality: number,
    currentReview: CardReview
  ): Promise<CardReview> {
    // Calculate new SM-2 parameters
    const sm2Result = calculateSM2({
      quality,
      repetitions: currentReview.repetitions,
      easeFactor: currentReview.ease_factor,
      interval: currentReview.interval,
    });

    const nextReviewDate = getNextReviewDate(sm2Result.interval);

    // Update the review in database
    const { data, error } = await supabase
      .from('card_reviews')
      .update({
        ease_factor: sm2Result.easeFactor,
        interval: sm2Result.interval,
        repetitions: sm2Result.repetitions,
        next_review_date: nextReviewDate.toISOString(),
        last_reviewed_at: new Date().toISOString(),
      })
      .eq('id', reviewId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get or create card review for a vocabulary item
   */
  async getOrCreateCardReview(userId: string, vocabularyId: string): Promise<CardReview> {
    // Try to get existing review
    const { data: existing } = await supabase
      .from('card_reviews')
      .select('*')
      .eq('user_id', userId)
      .eq('vocabulary_id', vocabularyId)
      .single();

    if (existing) {
      return existing;
    }

    // Create new review if doesn't exist
    return await this.initializeCardForUser(userId, vocabularyId);
  }

  /**
   * Get study statistics
   */
  async getStudyStats(userId: string) {
    const reviews = await this.getUserCardReviews(userId);

    const totalCards = reviews.length;
    const masteredCards = reviews.filter(r => r.repetitions >= 3).length;
    const inProgressCards = reviews.filter(r => r.repetitions > 0 && r.repetitions < 3).length;
    const newCards = reviews.filter(r => r.repetitions === 0).length;
    const dueToday = getDueCards(reviews).length;

    return {
      totalCards,
      masteredCards,
      inProgressCards,
      newCards,
      dueToday,
    };
  }

  /**
   * Search vocabulary by pinyin or meaning
   */
  async searchVocabulary(query: string, isPremium: boolean): Promise<VocabularyItem[]> {
    let dbQuery = supabase
      .from('vocabulary')
      .select('*')
      .or(`pinyin.ilike.%${query}%,meaning_english.ilike.%${query}%,meaning_urdu.ilike.%${query}%`)
      .limit(20);

    if (!isPremium) {
      dbQuery = dbQuery.eq('is_free', true);
    }

    const { data, error } = await dbQuery;

    if (error) throw error;
    return data || [];
  }
}

export const vocabularyService = new VocabularyService();
