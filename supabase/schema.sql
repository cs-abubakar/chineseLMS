-- Chinese LMS Database Schema for Supabase
-- This schema supports HSK learning with spaced repetition, exams, and video lectures

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    is_premium BOOLEAN DEFAULT FALSE,
    device_count INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vocabulary table (HSK words)
CREATE TABLE IF NOT EXISTS public.vocabulary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hsk_level INTEGER NOT NULL CHECK (hsk_level >= 1 AND hsk_level <= 6),
    simplified TEXT NOT NULL,
    traditional TEXT NOT NULL,
    pinyin TEXT NOT NULL,
    meaning_english TEXT NOT NULL,
    meaning_urdu TEXT NOT NULL,
    radical TEXT,
    radical_meaning TEXT,
    stroke_count INTEGER,
    decomposition TEXT[], -- Array of character components
    example_sentence_chinese TEXT,
    example_sentence_pinyin TEXT,
    example_sentence_english TEXT,
    example_sentence_urdu TEXT,
    audio_url TEXT,
    is_free BOOLEAN DEFAULT FALSE, -- Free tier access
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Card Reviews table (SM-2 algorithm data)
CREATE TABLE IF NOT EXISTS public.card_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    vocabulary_id UUID REFERENCES public.vocabulary(id) ON DELETE CASCADE NOT NULL,
    ease_factor DECIMAL(3, 2) DEFAULT 2.5, -- SM-2 ease factor
    interval INTEGER DEFAULT 0, -- Days until next review
    repetitions INTEGER DEFAULT 0, -- Number of successful reviews
    next_review_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_reviewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, vocabulary_id)
);

-- Mock Exams table
CREATE TABLE IF NOT EXISTS public.mock_exams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hsk_level INTEGER NOT NULL CHECK (hsk_level >= 1 AND hsk_level <= 6),
    exam_number INTEGER NOT NULL,
    title TEXT NOT NULL,
    duration_minutes INTEGER DEFAULT 60,
    total_questions INTEGER DEFAULT 30,
    passing_score INTEGER DEFAULT 60,
    is_free BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(hsk_level, exam_number)
);

-- Exam Questions table
CREATE TABLE IF NOT EXISTS public.exam_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    exam_id UUID REFERENCES public.mock_exams(id) ON DELETE CASCADE NOT NULL,
    question_number INTEGER NOT NULL,
    question_type TEXT CHECK (question_type IN ('multiple_choice', 'fill_blank', 'translation', 'listening')),
    question_text_chinese TEXT NOT NULL,
    question_text_urdu TEXT NOT NULL,
    options TEXT[], -- Array of answer options
    correct_answer TEXT NOT NULL,
    explanation_urdu TEXT,
    points INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Exam Attempts table
CREATE TABLE IF NOT EXISTS public.exam_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    exam_id UUID REFERENCES public.mock_exams(id) ON DELETE CASCADE NOT NULL,
    score INTEGER DEFAULT 0,
    total_questions INTEGER DEFAULT 0,
    correct_answers INTEGER DEFAULT 0,
    time_taken_minutes INTEGER DEFAULT 0,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Exam Answers table
CREATE TABLE IF NOT EXISTS public.exam_answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    attempt_id UUID REFERENCES public.exam_attempts(id) ON DELETE CASCADE NOT NULL,
    question_id UUID REFERENCES public.exam_questions(id) ON DELETE CASCADE NOT NULL,
    user_answer TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    time_spent_seconds INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Video Lectures table
CREATE TABLE IF NOT EXISTS public.video_lectures (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hsk_level INTEGER NOT NULL CHECK (hsk_level >= 1 AND hsk_level <= 6),
    title_english TEXT NOT NULL,
    title_urdu TEXT NOT NULL,
    description_urdu TEXT,
    youtube_video_id TEXT NOT NULL, -- YouTube video ID
    duration_minutes INTEGER DEFAULT 0,
    order INTEGER DEFAULT 0,
    topic TEXT,
    is_free BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Video Progress table
CREATE TABLE IF NOT EXISTS public.video_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    video_id UUID REFERENCES public.video_lectures(id) ON DELETE CASCADE NOT NULL,
    progress_seconds INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT FALSE,
    last_watched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, video_id)
);

-- Study Sessions table
CREATE TABLE IF NOT EXISTS public.study_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    session_type TEXT CHECK (session_type IN ('flashcard', 'exam', 'video')),
    duration_minutes INTEGER DEFAULT 0,
    items_reviewed INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_vocabulary_hsk_level ON public.vocabulary(hsk_level);
CREATE INDEX IF NOT EXISTS idx_vocabulary_is_free ON public.vocabulary(is_free);
CREATE INDEX IF NOT EXISTS idx_card_reviews_user_id ON public.card_reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_card_reviews_next_review ON public.card_reviews(next_review_date);
CREATE INDEX IF NOT EXISTS idx_exam_attempts_user_id ON public.exam_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_video_progress_user_id ON public.video_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_study_sessions_user_id ON public.study_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_study_sessions_created_at ON public.study_sessions(created_at);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.card_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_sessions ENABLE ROW LEVEL SECURITY;

-- Users can only view their own data
CREATE POLICY "Users can view own data" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Card Reviews policies
CREATE POLICY "Users can view own reviews" ON public.card_reviews
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own reviews" ON public.card_reviews
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews" ON public.card_reviews
    FOR UPDATE USING (auth.uid() = user_id);

-- Exam Attempts policies
CREATE POLICY "Users can view own attempts" ON public.exam_attempts
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own attempts" ON public.exam_attempts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own attempts" ON public.exam_attempts
    FOR UPDATE USING (auth.uid() = user_id);

-- Exam Answers policies
CREATE POLICY "Users can view own answers" ON public.exam_answers
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.exam_attempts
            WHERE exam_attempts.id = exam_answers.attempt_id
            AND exam_attempts.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own answers" ON public.exam_answers
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.exam_attempts
            WHERE exam_attempts.id = exam_answers.attempt_id
            AND exam_attempts.user_id = auth.uid()
        )
    );

-- Video Progress policies
CREATE POLICY "Users can view own progress" ON public.video_progress
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON public.video_progress
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON public.video_progress
    FOR UPDATE USING (auth.uid() = user_id);

-- Study Sessions policies
CREATE POLICY "Users can view own sessions" ON public.study_sessions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sessions" ON public.study_sessions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Public read access for vocabulary, exams, questions, and videos
CREATE POLICY "Public can view vocabulary" ON public.vocabulary
    FOR SELECT USING (true);

CREATE POLICY "Public can view exams" ON public.mock_exams
    FOR SELECT USING (true);

CREATE POLICY "Public can view questions" ON public.exam_questions
    FOR SELECT USING (true);

CREATE POLICY "Public can view videos" ON public.video_lectures
    FOR SELECT USING (true);

-- Function to increment device count
CREATE OR REPLACE FUNCTION public.increment_device_count(user_id UUID)
RETURNS INTEGER AS $$
DECLARE
    new_count INTEGER;
BEGIN
    UPDATE public.users
    SET device_count = device_count + 1
    WHERE id = user_id
    RETURNING device_count INTO new_count;

    RETURN new_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();
