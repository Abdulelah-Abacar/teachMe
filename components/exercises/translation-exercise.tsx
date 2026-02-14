"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Eye, RefreshCw, Info, Languages, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { getChatCompletion, getTextCompletion } from "@/controller/dataFetch";

interface TranslationExerciseProps {
  lesson: string;
  level: string;
  onScoreUpdate: (correct: boolean) => void;
}

export function TranslationExercise({
  lesson,
  level,
  onScoreUpdate,
}: TranslationExerciseProps) {
  const [message, setMessage] = useState("");
  const [userTranslation, setUserTranslation] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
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
        content: `أعطني جملة بسيطة جدًا باللغة الإنجليزية للمبتدئين (مستوى A1) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. قصيرة جدًا (5-7 كلمات كحد أقصى)
        2. تحتوي على كلمات أساسية بسيطة
        3. سهلة الترجمة للمبتدئين
        4. متعلقة بالمواقف اليومية الأساسية
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "I drink water. - أنا أشرب الماء."`,
      },
      A2: {
        role: "user",
        content: `أعطني جملة بسيطة باللغة الإنجليزية للمستوى المتوسط الأدنى (A2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. متوسطة الطول (7-10 كلمات)
        2. تحتوي على كلمات شائعة الاستخدام
        3. قابلة للترجمة بوضوح
        4. متعلقة بالحياة اليومية
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "She visits her family every weekend. - هي تزور عائلتها كل نهاية أسبوع."`,
      },
      B1: {
        role: "user",
        content: `أعطني جملة باللغة الإنجليزية للمستوى المتوسط (B1) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. واضحة ومباشرة (8-12 كلمة)
        2. تحتوي على مفردات متنوعة
        3. تتطلب مهارات ترجمة متوسطة
        4. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "If I have time tomorrow, I will visit the museum. - إذا كان لدي وقت غدًا، سأزور المتحف."`,
      },
      B2: {
        role: "user",
        content: `أعطني جملة متقدمة باللغة الإنجليزية للمستوى المتوسط الأعلى (B2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. أكثر تعقيدًا (10-15 كلمة)
        2. تحتوي على تراكيب نحوية متنوعة
        3. تتطلب دقة في الترجمة
        4. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Despite the challenges, the team completed the project successfully. - بالرغم من التحديات، أنجز الفريق المشروع بنجاح."`,
      },
      C1: {
        role: "user",
        content: `أعطني جملة متطورة باللغة الإنجليزية للمستوى المتقدم (C1) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. معقدة ودقيقة (12-18 كلمة)
        2. تحتوي على مفردات متخصصة وتعابير اصطلاحية
        3. تتطلب مهارات ترجمة احترافية
        4. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Having analyzed the data thoroughly, the researchers drew significant conclusions. - بعد تحليل البيانات بشكل شامل، توصل الباحثون إلى استنتاجات هامة."`,
      },
      C2: {
        role: "user",
        content: `أعطني جملة احترافية باللغة الإنجليزية للمستوى المتمكن (C2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. معقدة للغاية ودقيقة (15-20 كلمة)
        2. تحتوي على مفردات متقدمة وأساليب بلاغية
        3. تتطلب إتقان كامل للترجمة
        4. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Notwithstanding the prevailing uncertainties, the organization pursued its strategic objectives. - بغض النظر عن عدم اليقين السائد، واصلت المنظمة تحقيق أهدافها الاستراتيجية."`,
      },
    };

    return levelPrompts[level] || levelPrompts.A1;
  };

  const getSentence = async () => {
    setLoading(true);
    setShowHint(false);
    setUserTranslation("");
    setFeedback("");
    setShowFeedback(false);

    const prompt = getLevelBasedPrompt();
    const response = await getChatCompletion([prompt]);

    if (response?.status === 200 && response?.data) {
      setMessage(response.data.content);
      setContextPreviousMessage([
        prompt,
        {
          role: response.data.role,
          content: response.data.content,
        },
      ]);
    }

    setLoading(false);
  };

  const getNewSentence = async () => {
    setLoading(true);
    setShowHint(false);
    setUserTranslation("");
    setFeedback("");
    setShowFeedback(false);

    const response = await getChatCompletion([
      ...contextPreviousMessage,
      {
        role: "user",
        content: `أعطني جملة جديدة من نفس مستوى الصعوبة (${level}) تحتوي على ${
          lessonTitles[lesson] || lesson
        }. يجب أن تكون بنفس التنسيق: الجملة الإنجليزية - الترجمة العربية`,
      },
    ]);

    if (response?.status === 200 && response?.data) {
      setMessage(response.data.content);
      setContextPreviousMessage([
        ...contextPreviousMessage,
        {
          role: "user",
          content: `أعطني جملة جديدة من نفس مستوى الصعوبة (${level})`,
        },
        {
          role: response.data.role,
          content: response.data.content,
        },
      ]);
    }

    setLoading(false);
  };

  const handleCopy = async () => {
    const englishSentence = message.split("-")[0].trim();
    await navigator.clipboard.writeText(englishSentence);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCheck = async () => {
    if (!userTranslation.trim()) {
      return;
    }

    const englishSentence = message.split("-")[0].trim();
    const correctTranslation = message.split("-")[1]?.trim() || "";

    setLoading(true);

    const levelFeedback: Record<string, string> = {
      A1: "كن لطيفًا جدًا وتشجيعيًا. امدح أي محاولة حتى لو كانت بها أخطاء. صحح بلطف وبطريقة بسيطة.",
      A2: "كن تشجيعيًا ولكن قدم تصحيحات واضحة. ركز على الأخطاء الشائعة في الترجمة.",
      B1: "قدم ملاحظات متوازنة بين التشجيع والتصحيح. ناقش دقة الترجمة والمعنى.",
      B2: "قدم ملاحظات مفصلة ودقيقة. ناقش الفروق الدقيقة في الترجمة والأسلوب.",
      C1: "كن دقيقًا واحترافيًا في التصحيح. ناقش الدقة اللغوية والأسلوب.",
      C2: "كن متطلبًا ودقيقًا للغاية. ناقش الجوانب الدقيقة والأسلوب المتقدم في الترجمة.",
    };

    const feedbackStyle = levelFeedback[level] || levelFeedback.A1;

    const response =
      await getTextCompletion(`أنت مدقق ترجمة محترف تساعد متعلمي اللغة الإنجليزية العرب.
المستخدم في مستوى ${level}.
${feedbackStyle}

الجملة الإنجليزية: "${englishSentence}"
الترجمة الصحيحة: "${correctTranslation}"
ترجمة المستخدم: "${userTranslation.trim()}"

قيم ترجمة المستخدم بناءً على:
1. دقة المعنى
2. الدقة النحوية في العربية
3. اختيار المفردات المناسبة
4. السياق والأسلوب

قدم:
- هل الترجمة صحيحة أم تحتاج تحسين؟
- ما هي الأخطاء إن وجدت؟
- نصائح لتحسين مهارات الترجمة

اكتب ردك باللغة العربية بشكل واضح وبناء.`);

    if (response?.status === 200 && response?.data) {
      const feedbackText = response.data.text || response.data.content || "";
      setFeedback(feedbackText);
      setShowFeedback(true);

      // Determine if correct based on feedback
      const isCorrect =
        feedbackText.includes("صحيح") ||
        feedbackText.includes("ممتاز") ||
        feedbackText.includes("جيد جدا") ||
        feedbackText.includes("دقيق");

      onScoreUpdate(isCorrect);
    }

    setLoading(false);
  };

  useEffect(() => {
    getSentence();
  }, [lesson, level]);

  const englishSentence = message ? message.split("-")[0].trim() : "";
  const arabicTranslation =
    message && message.includes("-") ? message.split("-")[1].trim() : "";

  return (
    <div className="space-y-6">
      {/* Exercise Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-primary">
          تمرين الترجمة: {lessonTitles[lesson] || lesson}
        </h2>
        <p className="mt-2 text-muted-foreground">
          ترجم الجملة الإنجليزية إلى العربية (المستوى: {level})
        </p>
      </div>

      {/* Instructions */}
      <Card className="mx-auto max-w-2xl border-primary/20 bg-primary/5">
        <CardContent className="flex items-center gap-3 p-4">
          <Info className="h-5 w-5 text-primary shrink-0" />
          <p className="text-sm text-foreground">
            قم بترجمة الجملة الإنجليزية إلى اللغة العربية بأفضل ما تستطيع.
          </p>
        </CardContent>
      </Card>

      {loading && !message ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">جاري تحميل الجملة...</p>
        </div>
      ) : message ? (
        <>
          {/* English Sentence Card */}
          <Card className="mx-auto max-w-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Languages className="h-5 w-5 text-primary" />
                  <span className="font-medium text-foreground">
                    الجملة الإنجليزية:
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCopy}
                  className="h-8 w-8"
                >
                  <Copy className={cn("h-4 w-4", copied && "text-green-500")} />
                </Button>
              </div>

              <div className="rounded-xl bg-muted p-6 text-center" dir="ltr">
                <p className="text-2xl font-mono font-medium text-foreground">
                  {englishSentence}
                </p>
              </div>

              <div className="mt-4 text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowHint(!showHint)}
                  className="gap-2"
                >
                  <Eye className="h-4 w-4" />
                  {showHint ? "إخفاء الترجمة" : "إظهار تلميح ترجمي"}
                </Button>
              </div>

              {showHint && (
                <div className="mt-4 rounded-lg bg-accent/30 p-4 text-center">
                  <p className="text-foreground">{arabicTranslation}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* User Translation */}
          <Card className="mx-auto max-w-2xl shadow-lg">
            <CardContent className="space-y-4 p-6">
              <p className="font-medium text-foreground text-center">
                ترجمتك العربية:
              </p>
              <Textarea
                value={userTranslation}
                onChange={(e) => setUserTranslation(e.target.value)}
                placeholder="...اكتب ترجمتك العربية هنا"
                className="min-h-24 text-lg"
                dir="rtl"
              />
              <div className="flex justify-center gap-4">
                <Button
                  onClick={handleCheck}
                  className="px-8"
                  disabled={loading || !userTranslation.trim()}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      جاري التحقق...
                    </>
                  ) : (
                    "تحقق"
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={getNewSentence}
                  className="gap-2 bg-transparent"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4" />
                      جملة جديدة
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Feedback */}
          {showFeedback && feedback && (
            <Card className="mx-auto max-w-2xl border-purple-200 bg-purple-50 dark:bg-purple-950">
              <CardContent className="p-6">
                <p className="text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
                  تقييم الترجمة:
                </p>
                <p className="text-foreground whitespace-pre-line">
                  {feedback}
                </p>
              </CardContent>
            </Card>
          )}
        </>
      ) : null}
    </div>
  );
}
