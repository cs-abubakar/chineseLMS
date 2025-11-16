-- Sample Seed Data for Chinese LMS
-- HSK 3 Vocabulary, Mock Exams, and Video Lectures

-- ======================
-- SAMPLE HSK 3 VOCABULARY
-- ======================

INSERT INTO public.vocabulary (hsk_level, simplified, traditional, pinyin, meaning_english, meaning_urdu, radical, radical_meaning, stroke_count, decomposition, example_sentence_chinese, example_sentence_pinyin, example_sentence_english, example_sentence_urdu, is_free) VALUES
(3, '比较', '比較', 'bǐjiào', 'to compare; relatively', 'موازنہ کرنا؛ نسبتاً', '比', 'compare', 10, ARRAY['比', '较'], '这个比较便宜。', 'Zhège bǐjiào piányí.', 'This is relatively cheap.', 'یہ نسبتاً سستا ہے۔', true),
(3, '复习', '復習', 'fùxí', 'to review; to revise', 'دہرانا؛ نظرثانی کرنا', '彳', 'step', 9, ARRAY['复', '习'], '我每天复习中文。', 'Wǒ měitiān fùxí Zhōngwén.', 'I review Chinese every day.', 'میں ہر روز چینی زبان کا جائزہ لیتا ہوں۔', true),
(3, '害怕', '害怕', 'hàipà', 'to be afraid; to fear', 'ڈرنا', '宀', 'roof', 10, ARRAY['害', '怕'], '我不害怕考试。', 'Wǒ bù hàipà kǎoshì.', 'I am not afraid of exams.', 'مجھے امتحان سے ڈر نہیں لگتا۔', true),
(3, '角色', '角色', 'juésè', 'role; character', 'کردار', '角', 'horn', 11, ARRAY['角', '色'], '他演这个角色很好。', 'Tā yǎn zhège juésè hěn hǎo.', 'He plays this role very well.', 'وہ یہ کردار بہت اچھا ادا کرتا ہے۔', true),
(3, '借', '借', 'jiè', 'to borrow; to lend', 'ادھار لینا؛ دینا', '亻', 'person', 10, ARRAY['亻', '昔'], '我想借这本书。', 'Wǒ xiǎng jiè zhè běn shū.', 'I want to borrow this book.', 'میں یہ کتاب ادھار لینا چاہتا ہوں۔', true),
(3, '经过', '經過', 'jīngguò', 'to pass; to go through', 'گزرنا', '糸', 'silk', 13, ARRAY['经', '过'], '经过努力，我成功了。', 'Jīngguò nǔlì, wǒ chénggōng le.', 'Through hard work, I succeeded.', 'محنت کے بعد، میں کامیاب ہو گیا۔', true),
(3, '节目', '節目', 'jiémù', 'program; show', 'پروگرام', '艹', 'grass', 11, ARRAY['节', '目'], '这个节目很有意思。', 'Zhège jiémù hěn yǒu yìsi.', 'This program is very interesting.', 'یہ پروگرام بہت دلچسپ ہے۔', true),
(3, '结婚', '結婚', 'jiéhūn', 'to get married', 'شادی کرنا', '糸', 'silk', 13, ARRAY['结', '婚'], '他们去年结婚了。', 'Tāmen qùnián jiéhūn le.', 'They got married last year.', 'انہوں نے پچھلے سال شادی کی۔', true),
(3, '解决', '解決', 'jiějué', 'to solve; to resolve', 'حل کرنا', '角', 'horn', 13, ARRAY['解', '决'], '我们要解决这个问题。', 'Wǒmen yào jiějué zhège wèntí.', 'We need to solve this problem.', 'ہمیں یہ مسئلہ حل کرنا ہے۔', true),
(3, '镜子', '鏡子', 'jìngzi', 'mirror', 'آئینہ', '金', 'metal', 19, ARRAY['镜', '子'], '镜子里有个人。', 'Jìngzi lǐ yǒu gè rén.', 'There is a person in the mirror.', 'آئینے میں ایک شخص ہے۔', true),

-- Premium vocabulary (not free)
(3, '举办', '舉辦', 'jǔbàn', 'to hold (event); to organize', 'منعقد کرنا', '手', 'hand', 16, ARRAY['举', '办'], '我们举办了一个会议。', 'Wǒmen jǔbàn le yí gè huìyì.', 'We held a conference.', 'ہم نے ایک کانفرنس منعقد کی۔', false),
(3, '拒绝', '拒絕', 'jùjué', 'to refuse; to reject', 'انکار کرنا', '手', 'hand', 15, ARRAY['拒', '绝'], '我拒绝了他的邀请。', 'Wǒ jùjué le tā de yāoqǐng.', 'I refused his invitation.', 'میں نے اس کی دعوت سے انکار کر دیا۔', false),
(3, '开玩笑', '開玩笑', 'kāi wánxiào', 'to joke; to make fun of', 'مذاق کرنا', '开', 'open', 16, ARRAY['开', '玩', '笑'], '他在开玩笑。', 'Tā zài kāi wánxiào.', 'He is joking.', 'وہ مذاق کر رہا ہے۔', false),
(3, '可怜', '可憐', 'kělián', 'pitiful; poor', 'قابل رحم', '可', 'can', 13, ARRAY['可', '怜'], '这个孩子很可怜。', 'Zhège háizi hěn kělián.', 'This child is very pitiful.', 'یہ بچہ بہت قابل رحم ہے۔', false),
(3, '肯定', '肯定', 'kěndìng', 'to confirm; certainly', 'تصدیق کرنا؛ یقیناً', '肉', 'meat', 15, ARRAY['肯', '定'], '我肯定会去。', 'Wǒ kěndìng huì qù.', 'I will definitely go.', 'میں یقیناً جاؤں گا۔', false);

-- ======================
-- MOCK EXAMS
-- ======================

-- HSK 3 Mock Exam 1 (Free)
INSERT INTO public.mock_exams (hsk_level, exam_number, title, duration_minutes, total_questions, passing_score, is_free) VALUES
(3, 1, 'HSK 3 Mock Exam 1', 60, 30, 60, true);

-- Get the exam ID
DO $$
DECLARE
    exam1_id UUID;
BEGIN
    SELECT id INTO exam1_id FROM public.mock_exams WHERE hsk_level = 3 AND exam_number = 1;

    -- Insert questions for Exam 1
    INSERT INTO public.exam_questions (exam_id, question_number, question_type, question_text_chinese, question_text_urdu, options, correct_answer, explanation_urdu, points) VALUES
    (exam1_id, 1, 'multiple_choice', '这个东西____便宜。', 'یہ چیز ____ سستی ہے۔', ARRAY['很', '比较', '最', '太'], '比较', '"比较" کا مطلب ہے "نسبتاً"۔', 1),
    (exam1_id, 2, 'multiple_choice', '我每天____中文。', 'میں ہر روز چینی زبان ____ ہوں۔', ARRAY['学习', '复习', '预习', '练习'], '复习', '"复习" کا مطلب ہے "دہرانا"۔', 1),
    (exam1_id, 3, 'multiple_choice', '他____考试。', 'وہ امتحان سے ____۔', ARRAY['喜欢', '害怕', '高兴', '难过'], '害怕', '"害怕" کا مطلب ہے "ڈرنا"۔', 1),
    (exam1_id, 4, 'fill_blank', '我想____这本书。', 'میں یہ کتاب ادھار لینا چاہتا ہوں۔', ARRAY['借'], '借', '"借" کا مطلب ہے "ادھار لینا"۔', 1),
    (exam1_id, 5, 'fill_blank', '他们去年____了。', 'انہوں نے پچھلے سال شادی کی۔', ARRAY['结婚'], '结婚', '"结婚" کا مطلب ہے "شادی کرنا"۔', 1);
END $$;

-- HSK 3 Mock Exam 2 (Premium)
INSERT INTO public.mock_exams (hsk_level, exam_number, title, duration_minutes, total_questions, passing_score, is_free) VALUES
(3, 2, 'HSK 3 Mock Exam 2', 60, 30, 60, false);

-- HSK 3 Mock Exam 3 (Premium)
INSERT INTO public.mock_exams (hsk_level, exam_number, title, duration_minutes, total_questions, passing_score, is_free) VALUES
(3, 3, 'HSK 3 Mock Exam 3', 60, 30, 60, false);

-- ======================
-- VIDEO LECTURES
-- ======================

-- Free video lectures
INSERT INTO public.video_lectures (hsk_level, title_english, title_urdu, description_urdu, youtube_video_id, duration_minutes, order, topic, is_free) VALUES
(3, 'HSK 3 Introduction', 'HSK 3 تعارف', 'HSK 3 کی تیاری کے لیے مکمل تعارف اور رہنمائی', 'dQw4w9WgXcQ', 25, 1, 'Introduction', true),
(3, 'Comparison Words (比较)', 'موازنہ کے الفاظ', 'چینی زبان میں موازنہ کرنے کے طریقے', 'dQw4w9WgXcQ', 20, 2, 'Grammar', true),
(3, 'Time & Frequency', 'وقت اور تعدد', 'وقت اور تعدد کے اظہار کی تعلیم', 'dQw4w9WgXcQ', 18, 3, 'Grammar', true);

-- Premium video lectures
INSERT INTO public.video_lectures (hsk_level, title_english, title_urdu, description_urdu, youtube_video_id, duration_minutes, order, topic, is_free) VALUES
(3, 'Advanced Grammar Patterns', 'اعلیٰ گرامر کے نمونے', 'HSK 3 کے اہم گرامر کے نمونوں کی تفصیل', 'dQw4w9WgXcQ', 30, 4, 'Grammar', false),
(3, 'Reading Comprehension', 'پڑھنے کی سمجھ', 'HSK 3 کے لیے پڑھنے کی مہارت بڑھانا', 'dQw4w9WgXcQ', 25, 5, 'Reading', false),
(3, 'Listening Practice', 'سننے کی مشق', 'HSK 3 کے لیے سننے کی مہارت', 'dQw4w9WgXcQ', 22, 6, 'Listening', false),
(3, 'Writing Skills', 'لکھنے کی مہارت', 'HSK 3 کے لیے لکھنے کی تکنیک', 'dQw4w9WgXcQ', 28, 7, 'Writing', false);

-- Add more vocabulary examples to reach 600 words target
-- (In production, you would have a complete list of 600 HSK 3 words)
-- This is just a sample to demonstrate the structure
