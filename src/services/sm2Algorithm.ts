/**
 * SuperMemo SM-2 Algorithm Implementation
 *
 * This algorithm calculates the optimal time interval for reviewing flashcards
 * based on the user's performance.
 *
 * Quality ratings:
 * 5 - perfect response
 * 4 - correct response after hesitation
 * 3 - correct response with difficulty
 * 2 - incorrect response; easy to recall correct
 * 1 - incorrect response; correct seemed familiar
 * 0 - complete blackout
 */

export interface SM2Result {
  interval: number; // Days until next review
  repetitions: number; // Number of successful reviews
  easeFactor: number; // Multiplier for interval (2.5 default)
}

export interface SM2Input {
  quality: number; // 0-5
  repetitions: number;
  easeFactor: number;
  interval: number;
}

/**
 * Calculate next review parameters using SM-2 algorithm
 * @param quality - Quality of recall (0-5)
 * @param repetitions - Number of consecutive correct recalls
 * @param easeFactor - Current ease factor (default 2.5)
 * @param interval - Current interval in days
 * @returns Next review parameters
 */
export function calculateSM2(input: SM2Input): SM2Result {
  let { quality, repetitions, easeFactor, interval } = input;

  // Ensure quality is within valid range
  quality = Math.max(0, Math.min(5, quality));

  // Calculate new ease factor
  const newEaseFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  let newInterval: number;
  let newRepetitions: number;

  // If quality < 3, restart the learning process
  if (quality < 3) {
    newRepetitions = 0;
    newInterval = 1; // Review again tomorrow
  } else {
    newRepetitions = repetitions + 1;

    // Calculate interval based on repetition number
    if (newRepetitions === 1) {
      newInterval = 1; // First successful review: 1 day
    } else if (newRepetitions === 2) {
      newInterval = 6; // Second successful review: 6 days
    } else {
      // Subsequent reviews: multiply previous interval by ease factor
      newInterval = Math.round(interval * newEaseFactor);
    }
  }

  return {
    interval: newInterval,
    repetitions: newRepetitions,
    easeFactor: newEaseFactor,
  };
}

/**
 * Get cards due for review
 * @param cards - Array of card reviews
 * @param currentDate - Current date (default: today)
 * @returns Cards that are due for review
 */
export function getDueCards<T extends { next_review_date: string }>(
  cards: T[],
  currentDate: Date = new Date()
): T[] {
  return cards.filter((card) => {
    const nextReviewDate = new Date(card.next_review_date);
    return nextReviewDate <= currentDate;
  });
}

/**
 * Get the next review date
 * @param intervalDays - Number of days until next review
 * @param fromDate - Starting date (default: today)
 * @returns Next review date
 */
export function getNextReviewDate(
  intervalDays: number,
  fromDate: Date = new Date()
): Date {
  const nextDate = new Date(fromDate);
  nextDate.setDate(nextDate.getDate() + intervalDays);
  return nextDate;
}

/**
 * Initialize a new card for spaced repetition
 * @returns Initial SM-2 parameters
 */
export function initializeCard(): Omit<SM2Result, 'interval'> & { interval: number } {
  return {
    repetitions: 0,
    easeFactor: 2.5,
    interval: 0, // Will be reviewed immediately
  };
}

/**
 * Get quality rating description
 * @param quality - Quality rating (0-5)
 * @param language - Language for description
 * @returns Description of the quality rating
 */
export function getQualityDescription(
  quality: number,
  language: 'en' | 'ur' = 'en'
): string {
  const descriptions = {
    en: {
      5: 'Perfect - Instant recall',
      4: 'Correct - After hesitation',
      3: 'Correct - With difficulty',
      2: 'Incorrect - Correct seemed easy',
      1: 'Incorrect - Correct seemed familiar',
      0: 'Complete blackout',
    },
    ur: {
      5: 'کامل - فوری یاد',
      4: 'صحیح - تھوڑی تاخیر کے بعد',
      3: 'صحیح - مشکل سے',
      2: 'غلط - صحیح آسان لگا',
      1: 'غلط - صحیح واقف لگا',
      0: 'بالکل نہیں یاد',
    },
  };

  return descriptions[language][quality as keyof typeof descriptions.en] || '';
}
