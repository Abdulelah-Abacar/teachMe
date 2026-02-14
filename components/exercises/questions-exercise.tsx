"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  XCircle,
  RefreshCw,
  Lightbulb,
  Loader2,
} from "lucide-react";
import { getChatCompletion } from "@/controller/dataFetch";

interface Question {
  sentence: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuestionsExerciseProps {
  lesson: string;
  level: string;
  onScoreUpdate: (correct: boolean) => void;
}

export function QuestionsExercise({
  lesson,
  level,
  onScoreUpdate,
}: QuestionsExerciseProps) {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [loading, setLoading] = useState(false);
  const [contextPreviousMessage, setContextPreviousMessage] = useState<any[]>(
    []
  );

  // Lesson titles mapping
  const lessonTitles: Record<string, string> = {
    "simple-present": "المضارع البسيط",
    "personal-pronouns": "الضمائر الشخصية",
    "basic-greetings": "التحيات الأساسية",
    "numbers-1-100": "الأرقام من ١ إلى ١٠٠",
    "common-verbs": "الأفعال الشائعة",
    "daily-routine": "الروتين اليومي",
    "family-members": "أفراد العائلة",
    "colors-and-shapes": "الألوان والأشكال",
  };

  const getLevelBasedPrompt = () => {
    const grammarConcept = lessonTitles[lesson] || lesson;

    const levelPrompts: Record<string, any> = {
      A1: {
        role: "user",
        content: `أنشئ سؤال اختيار من متعدد (multiple choice) باللغة الإنجليزية للمبتدئين (مستوى A1) عن ${grammarConcept}.

المطلوب:
1. جملة بها فراغ يحتاج إلى إكمال (استخدم ____ للفراغ)
2. 3 خيارات فقط (A, B, C)
3. يجب أن تكون الجملة بسيطة جداً (5-8 كلمات)
4. الخيارات يجب أن تكون كلمة واحدة أو كلمتين
5. شرح بسيط للقاعدة بالعربية

الرد يجب أن يكون بهذا التنسيق الدقيق:
Sentence: [الجملة مع الفراغ ____]
A) [الخيار الأول]
B) [الخيار الثاني]
C) [الخيار الثالث]
Correct: [A أو B أو C]
Explanation: [شرح القاعدة بالعربية]

مثال:
Sentence: She ____ to school every day.
A) go
B) goes
C) going
Correct: B
Explanation: نستخدم "goes" مع الضمائر المفردة (she, he, it) في زمن المضارع البسيط.`,
      },
      A2: {
        role: "user",
        content: `أنشئ سؤال اختيار من متعدد باللغة الإنجليزية للمستوى المتوسط الأدنى (A2) عن ${grammarConcept}.

المطلوب:
1. جملة بها فراغ (استخدم ____ للفراغ)
2. 4 خيارات (A, B, C, D)
3. جملة واضحة (7-12 كلمة)
4. خيارات متنوعة لاختبار الفهم
5. شرح مفصل بالعربية

التنسيق:
Sentence: [الجملة مع ____]
A) [خيار 1]
B) [خيار 2]
C) [خيار 3]
D) [خيار 4]
Correct: [A/B/C/D]
Explanation: [شرح بالعربية]`,
      },
      B1: {
        role: "user",
        content: `أنشئ سؤال اختيار من متعدد باللغة الإنجليزية للمستوى المتوسط (B1) عن ${grammarConcept}.

المطلوب:
1. جملة متوسطة التعقيد مع فراغ (8-15 كلمة)
2. 4 خيارات متقاربة
3. يجب أن يختبر السؤال الفهم العميق
4. شرح تفصيلي بالعربية

التنسيق المطلوب:
Sentence: [الجملة مع ____]
A) [خيار 1]
B) [خيار 2]
C) [خيار 3]
D) [خيار 4]
Correct: [A/B/C/D]
Explanation: [شرح بالعربية]`,
      },
      B2: {
        role: "user",
        content: `أنشئ سؤال اختيار من متعدد متقدم باللغة الإنجليزية (مستوى B2) عن ${grammarConcept}.

المطلوب:
1. جملة معقدة مع فراغ (10-18 كلمة)
2. 4 خيارات صعبة ومتشابهة
3. يختبر التراكيب النحوية المتقدمة
4. شرح مفصل بالعربية

التنسيق:
Sentence: [الجملة مع ____]
A) [خيار 1]
B) [خيار 2]
C) [خيار 3]
D) [خيار 4]
Correct: [A/B/C/D]
Explanation: [شرح بالعربية]`,
      },
      C1: {
        role: "user",
        content: `أنشئ سؤال اختيار من متعدد متطور باللغة الإنجليزية (مستوى C1) عن ${grammarConcept}.

المطلوب:
1. جملة معقدة ودقيقة مع فراغ (12-20 كلمة)
2. 4 خيارات متقدمة جداً
3. يختبر الفروق الدقيقة في الاستخدام
4. شرح احترافي بالعربية

التنسيق:
Sentence: [الجملة مع ____]
A) [خيار 1]
B) [خيار 2]
C) [خيار 3]
D) [خيار 4]
Correct: [A/B/C/D]
Explanation: [شرح بالعربية]`,
      },
      C2: {
        role: "user",
        content: `أنشئ سؤال اختيار من متعدد احترافي باللغة الإنجليزية (مستوى C2) عن ${grammarConcept}.

المطلوب:
1. جملة معقدة للغاية مع فراغ (15-25 كلمة)
2. 4 خيارات دقيقة جداً ومتشابهة
3. يختبر الإتقان الكامل
4. شرح شامل بالعربية

التنسيق:
Sentence: [الجملة مع ____]
A) [خيار 1]
B) [خيار 2]
C) [خيار 3]
D) [خيار 4]
Correct: [A/B/C/D]
Explanation: [شرح بالعربية]`,
      },
    };

    return levelPrompts[level] || levelPrompts.A1;
  };

  const parseQuestionResponse = (content: string): Question | null => {
    try {
      const lines = content
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      const sentenceLine = lines.find((line) => line.startsWith("Sentence:"));
      const correctLine = lines.find((line) => line.startsWith("Correct:"));
      const explanationLine = lines.find((line) =>
        line.startsWith("Explanation:")
      );

      if (!sentenceLine || !correctLine || !explanationLine) {
        return null;
      }

      const sentence = sentenceLine.replace("Sentence:", "").trim();
      const correctLetter = correctLine
        .replace("Correct:", "")
        .trim()
        .toUpperCase();
      const explanation = explanationLine.replace("Explanation:", "").trim();

      const options: string[] = [];
      const optionLines = lines.filter((line) => /^[A-D]\)/.test(line));

      optionLines.forEach((line) => {
        const optionText = line.replace(/^[A-D]\)\s*/, "").trim();
        options.push(optionText);
      });

      if (options.length < 3) {
        return null;
      }

      const correctIndex = correctLetter.charCodeAt(0) - 65; // Convert A->0, B->1, etc.

      return {
        sentence,
        options,
        correctIndex,
        explanation,
      };
    } catch (err) {
      console.error("Error parsing question:", err);
      return null;
    }
  };

  const loadQuestion = async () => {
    setLoading(true);
    setSelectedAnswer(null);
    setShowResult(false);
    setShowHint(false);

    const prompt = getLevelBasedPrompt();
    const response = await getChatCompletion([prompt]);

    if (response?.status === 200 && response?.data) {
      const parsed = parseQuestionResponse(response.data.content);

      if (parsed) {
        setCurrentQuestion(parsed);
        setContextPreviousMessage([
          prompt,
          {
            role: response.data.role,
            content: response.data.content,
          },
        ]);
      }
    }

    setLoading(false);
  };

  const loadNewQuestion = async () => {
    setLoading(true);
    setSelectedAnswer(null);
    setShowResult(false);
    setShowHint(false);

    const response = await getChatCompletion([
      ...contextPreviousMessage,
      {
        role: "user",
        content: `أعطني سؤال جديد مختلف من نفس مستوى الصعوبة (${level}) عن ${
          lessonTitles[lesson] || lesson
        }. يجب أن يكون بنفس التنسيق السابق.`,
      },
    ]);

    if (response?.status === 200 && response?.data) {
      const parsed = parseQuestionResponse(response.data.content);

      if (parsed) {
        setCurrentQuestion(parsed);
        setContextPreviousMessage([
          ...contextPreviousMessage,
          {
            role: "user",
            content: "أعطني سؤال جديد",
          },
          {
            role: response.data.role,
            content: response.data.content,
          },
        ]);
      }
    }

    setLoading(false);
  };

  const handleAnswerSelect = (index: number) => {
    if (showResult || !currentQuestion) return;
    setSelectedAnswer(index);
    setShowResult(true);
    onScoreUpdate(index === currentQuestion.correctIndex);
  };

  useEffect(() => {
    loadQuestion();
  }, [lesson, level]);

  const isCorrect =
    currentQuestion && selectedAnswer === currentQuestion.correctIndex;

  return (
    <div className="space-y-6">
      {/* Exercise Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-primary">
          تمرين: {lessonTitles[lesson] || lesson}
        </h2>
        <p className="mt-2 text-muted-foreground">
          اختر الإجابة الصحيحة لملء الفراغ (المستوى: {level})
        </p>
      </div>

      {loading && !currentQuestion ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">جاري تحميل السؤال...</p>
        </div>
      ) : currentQuestion ? (
        <>
          {/* Question Card */}
          <Card className="mx-auto max-w-2xl shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-lg font-medium text-muted-foreground">
                السؤال:
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Sentence */}
              <p
                className="text-center text-xl font-medium text-foreground"
                dir="ltr"
              >
                {currentQuestion.sentence}
              </p>

              {/* Divider */}
              <div className="border-t" />

              {/* Options */}
              <div className="space-y-3">
                <p className="text-center text-sm font-medium text-muted-foreground">
                  اختر الإجابة الصحيحة:
                </p>
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showResult}
                      className={cn(
                        "w-full rounded-xl border-2 px-6 py-4 text-lg font-medium transition-all",
                        "hover:border-primary/50 hover:bg-primary/5",
                        "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                        showResult &&
                          index === currentQuestion.correctIndex &&
                          "border-green-500 bg-green-50 dark:bg-green-950/30",
                        showResult &&
                          selectedAnswer === index &&
                          !isCorrect &&
                          "border-red-500 bg-red-50 dark:bg-red-950/30",
                        !showResult &&
                          selectedAnswer === index &&
                          "border-primary bg-primary/10"
                      )}
                    >
                      <div
                        className="flex items-center justify-between"
                        dir="ltr"
                      >
                        <span>
                          {String.fromCharCode(65 + index)}) {option}
                        </span>
                        {showResult &&
                          index === currentQuestion.correctIndex && (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          )}
                        {showResult &&
                          selectedAnswer === index &&
                          !isCorrect && (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Result Message */}
              {showResult && (
                <div
                  className={cn(
                    "rounded-lg p-4 text-center",
                    isCorrect
                      ? "bg-green-100 dark:bg-green-950/50"
                      : "bg-red-100 dark:bg-red-950/50"
                  )}
                >
                  <p
                    className={cn(
                      "font-medium",
                      isCorrect
                        ? "text-green-700 dark:text-green-300"
                        : "text-red-700 dark:text-red-300"
                    )}
                  >
                    {isCorrect
                      ? "إجابة صحيحة! أحسنت!"
                      : "إجابة خاطئة. حاول مرة أخرى!"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              onClick={() => setShowHint(!showHint)}
              className="gap-2"
            >
              <Lightbulb className="h-4 w-4" />
              {showHint ? "إخفاء الشرح" : "شرح القاعدة"}
            </Button>
            <Button
              onClick={loadNewQuestion}
              className="gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  جاري التحميل...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  سؤال جديد
                </>
              )}
            </Button>
          </div>

          {/* Hint */}
          {showHint && (
            <Card className="mx-auto max-w-2xl bg-accent/30">
              <CardContent className="p-4">
                <p className="text-sm text-foreground">
                  <strong>شرح القاعدة:</strong> {currentQuestion.explanation}
                </p>
              </CardContent>
            </Card>
          )}
        </>
      ) : null}
    </div>
  );
}
