// User Types
export interface User {
  id: string;
  email: string;
  full_name: string;
  is_premium: boolean;
  device_count: number;
  created_at: string;
}

// Vocabulary Types
export interface VocabularyItem {
  id: string;
  hsk_level: number;
  simplified: string;
  traditional: string;
  pinyin: string;
  meaning_english: string;
  meaning_urdu: string;
  radical: string;
  radical_meaning: string;
  stroke_count: number;
  decomposition: string[];
  example_sentence_chinese: string;
  example_sentence_pinyin: string;
  example_sentence_english: string;
  example_sentence_urdu: string;
  audio_url?: string;
  is_free: boolean;
}

// Spaced Repetition Types (SM-2 Algorithm)
export interface CardReview {
  id: string;
  user_id: string;
  vocabulary_id: string;
  ease_factor: number; // Default: 2.5
  interval: number; // Days until next review
  repetitions: number; // Number of successful reviews
  next_review_date: string;
  last_reviewed_at: string;
  created_at: string;
}

export interface ReviewResult {
  quality: number; // 0-5 (0=complete blackout, 5=perfect response)
  vocabulary_id: string;
}

// Mock Exam Types
export interface MockExam {
  id: string;
  hsk_level: number;
  exam_number: number;
  title: string;
  duration_minutes: number;
  total_questions: number;
  passing_score: number;
  is_free: boolean;
}

export interface ExamQuestion {
  id: string;
  exam_id: string;
  question_number: number;
  question_type: 'multiple_choice' | 'fill_blank' | 'translation' | 'listening';
  question_text_chinese: string;
  question_text_urdu: string;
  options: string[];
  correct_answer: string;
  explanation_urdu: string;
  points: number;
}

export interface ExamAttempt {
  id: string;
  user_id: string;
  exam_id: string;
  score: number;
  total_questions: number;
  correct_answers: number;
  time_taken_minutes: number;
  started_at: string;
  completed_at: string;
}

export interface ExamAnswer {
  id: string;
  attempt_id: string;
  question_id: string;
  user_answer: string;
  is_correct: boolean;
  time_spent_seconds: number;
}

// Video Lecture Types
export interface VideoLecture {
  id: string;
  hsk_level: number;
  title_english: string;
  title_urdu: string;
  description_urdu: string;
  youtube_video_id: string;
  duration_minutes: number;
  order: number;
  topic: string;
  is_free: boolean;
}

export interface VideoProgress {
  id: string;
  user_id: string;
  video_id: string;
  progress_seconds: number;
  completed: boolean;
  last_watched_at: string;
}

// Performance Analytics Types
export interface UserStatistics {
  user_id: string;
  total_words_learned: number;
  words_mastered: number;
  words_in_progress: number;
  current_streak_days: number;
  longest_streak_days: number;
  total_study_time_minutes: number;
  exams_completed: number;
  average_exam_score: number;
  videos_completed: number;
}

export interface StudySession {
  id: string;
  user_id: string;
  session_type: 'flashcard' | 'exam' | 'video';
  duration_minutes: number;
  items_reviewed: number;
  created_at: string;
}

// Localization Types
export type Language = 'en' | 'ur' | 'ar';

export interface LocalizedString {
  en: string;
  ur: string;
  ar?: string;
}
