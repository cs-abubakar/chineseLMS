import { supabase } from '../config/supabase';
import { MockExam, ExamQuestion, ExamAttempt, ExamAnswer } from '../types';

export class ExamService {
  /**
   * Get all mock exams for a specific HSK level
   */
  async getExamsByLevel(hskLevel: number, isPremium: boolean): Promise<MockExam[]> {
    let query = supabase
      .from('mock_exams')
      .select('*')
      .eq('hsk_level', hskLevel)
      .order('exam_number');

    if (!isPremium) {
      query = query.eq('is_free', true);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  }

  /**
   * Get a specific mock exam
   */
  async getExam(examId: string): Promise<MockExam | null> {
    const { data, error } = await supabase
      .from('mock_exams')
      .select('*')
      .eq('id', examId)
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get all questions for an exam
   */
  async getExamQuestions(examId: string): Promise<ExamQuestion[]> {
    const { data, error } = await supabase
      .from('exam_questions')
      .select('*')
      .eq('exam_id', examId)
      .order('question_number');

    if (error) throw error;
    return data || [];
  }

  /**
   * Start a new exam attempt
   */
  async startExamAttempt(userId: string, examId: string): Promise<ExamAttempt> {
    const { data, error } = await supabase
      .from('exam_attempts')
      .insert([
        {
          user_id: userId,
          exam_id: examId,
          score: 0,
          total_questions: 0,
          correct_answers: 0,
          time_taken_minutes: 0,
          started_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Submit an answer for a question
   */
  async submitAnswer(
    attemptId: string,
    questionId: string,
    userAnswer: string,
    correctAnswer: string,
    timeSpentSeconds: number
  ): Promise<ExamAnswer> {
    const isCorrect = userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();

    const { data, error } = await supabase
      .from('exam_answers')
      .insert([
        {
          attempt_id: attemptId,
          question_id: questionId,
          user_answer: userAnswer,
          is_correct: isCorrect,
          time_spent_seconds: timeSpentSeconds,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Complete an exam attempt
   */
  async completeExamAttempt(
    attemptId: string,
    totalQuestions: number,
    correctAnswers: number,
    timeSpentMinutes: number
  ): Promise<ExamAttempt> {
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    const { data, error } = await supabase
      .from('exam_attempts')
      .update({
        score,
        total_questions: totalQuestions,
        correct_answers: correctAnswers,
        time_taken_minutes: timeSpentMinutes,
        completed_at: new Date().toISOString(),
      })
      .eq('id', attemptId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get user's exam attempts
   */
  async getUserExamAttempts(userId: string): Promise<ExamAttempt[]> {
    const { data, error } = await supabase
      .from('exam_attempts')
      .select('*')
      .eq('user_id', userId)
      .order('started_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Get exam attempt with answers
   */
  async getExamAttemptDetails(attemptId: string) {
    const { data: attempt, error: attemptError } = await supabase
      .from('exam_attempts')
      .select('*')
      .eq('id', attemptId)
      .single();

    if (attemptError) throw attemptError;

    const { data: answers, error: answersError } = await supabase
      .from('exam_answers')
      .select(`
        *,
        exam_questions (*)
      `)
      .eq('attempt_id', attemptId);

    if (answersError) throw answersError;

    return {
      attempt,
      answers,
    };
  }

  /**
   * Get exam statistics for a user
   */
  async getExamStats(userId: string) {
    const attempts = await this.getUserExamAttempts(userId);

    const totalAttempts = attempts.filter(a => a.completed_at).length;
    const averageScore = totalAttempts > 0
      ? attempts.reduce((sum, a) => sum + a.score, 0) / totalAttempts
      : 0;
    const passedExams = attempts.filter(a => a.score >= 60).length;
    const bestScore = totalAttempts > 0
      ? Math.max(...attempts.map(a => a.score))
      : 0;

    return {
      totalAttempts,
      averageScore: Math.round(averageScore),
      passedExams,
      bestScore,
    };
  }
}

export const examService = new ExamService();
