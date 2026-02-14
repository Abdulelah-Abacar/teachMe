"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Volume2,
  RotateCcw,
  Eye,
  RefreshCw,
  Info,
  Loader2,
} from "lucide-react";
import { getChatCompletion, getTextCompletion } from "@/controller/dataFetch";

interface ListeningExerciseProps {
  lesson: string;
  level: string;
  onScoreUpdate: (correct: boolean) => void;
}

export function ListeningExercise({
  lesson,
  level,
  onScoreUpdate,
}: ListeningExerciseProps) {
  const [message, setMessage] = useState("");
  const [userInput, setUserInput] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState([1]);
  const [isPlaying, setIsPlaying] = useState(false);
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
        3. مناسبة لمتعلمي اللغة العربية
        4. متعلقة بالمواقف اليومية الأساسية
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "I drink water. - أنا أشرب الماء."`,
      },
      A2: {
        role: "user",
        content: `أعطني جملة بسيطة باللغة الإنجليزية للمستوى المتوسط الأدنى (A2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. متوسطة الطول (7-10 كلمات)
        2. تحتوي على كلمات شائعة الاستخدام
        3. مناسبة لمتعلمي اللغة العربية
        4. متعلقة بالحياة اليومية والعائلة والعمل
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "She visits her family every weekend. - هي تزور عائلتها كل نهاية أسبوع."`,
      },
      B1: {
        role: "user",
        content: `أعطني جملة باللغة الإنجليزية للمستوى المتوسط (B1) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. واضحة ومباشرة (8-12 كلمة)
        2. تحتوي على مفردات متنوعة
        3. مناسبة لمتعلمي اللغة العربية المتقدمين قليلاً
        4. يمكن أن تتناول مواضيع مثل العمل، الدراسة، الهوايات
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "If I have time tomorrow, I will go to the library. - إذا كان لدي وقت غدًا، سأذهب إلى المكتبة."`,
      },
      B2: {
        role: "user",
        content: `أعطني جملة متقدمة باللغة الإنجليزية للمستوى المتوسط الأعلى (B2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. أكثر تعقيدًا (10-15 كلمة)
        2. تحتوي على تراكيب نحوية متنوعة
        3. مناسبة لمتعلمي اللغة العربية ذوي المستوى الجيد
        4. يمكن أن تتناول مواضيع اجتماعية أو ثقافية
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Despite the heavy rain, the match continued as scheduled. - بالرغم من المطر الغزير، استمرت المباراة كما هو مخطط لها."`,
      },
      C1: {
        role: "user",
        content: `أعطني جملة متطورة باللغة الإنجليزية للمستوى المتقدم (C1) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. معقدة ودقيقة (12-18 كلمة)
        2. تحتوي على مفردات متخصصة وتعابير اصطلاحية
        3. مناسبة لمتعلمي اللغة العربية المتقدمين
        4. يمكن أن تتناول مواضيع أكاديمية أو مهنية
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Having completed his research, the scientist published his findings. - بعد أن أكمل بحثه، نشر العالم نتائجه."`,
      },
      C2: {
        role: "user",
        content: `أعطني جملة احترافية باللغة الإنجليزية للمستوى المتمكن (C2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. معقدة للغاية ودقيقة (15-20 كلمة)
        2. تحتوي على مفردات متقدمة وأساليب بلاغية
        3. مناسبة لمتعلمي اللغة العربية المتمكنين
        4. يمكن أن تتناول مواضيع فلسفية أو أدبية أو علمية متقدمة
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Notwithstanding the prevailing uncertainties, the corporation proceeded with expansion. - بغض النظر عن عدم اليقين السائد، شرعت الشركة في التوسع."`,
      },
    };

    return levelPrompts[level] || levelPrompts.A1;
  };

  const getSentence = async () => {
    setLoading(true);
    setShowAnswer(false);
    setUserInput("");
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
    setShowAnswer(false);
    setUserInput("");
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

  const handlePlay = () => {
    if ("speechSynthesis" in window && message) {
      setIsPlaying(true);
      const englishSentence = message.split("-")[0].trim();
      const utterance = new SpeechSynthesisUtterance(englishSentence);
      utterance.rate = playbackSpeed[0];
      utterance.lang = "en-US";
      utterance.onend = () => setIsPlaying(false);
      speechSynthesis.speak(utterance);
    }
  };

  const handleReplay = () => {
    speechSynthesis.cancel();
    handlePlay();
  };

  const handleCheck = async () => {
    if (!userInput.trim()) {
      return;
    }

    const englishSentence = message.split("-")[0].trim();

    setLoading(true);

    const response =
      await getTextCompletion(`أنت مساعد لتعليم اللغة الإنجليزية لمتعلمين عرب. 
    المستخدم في مستوى ${level}.
    
    الجملة الصحيحة: "${englishSentence}"
    ما كتبه المستخدم: "${userInput.trim()}"
    
    قارن بين الجملتين وقدم:
    1. هل الجملة صحيحة تمامًا؟
    2. إذا كانت هناك أخطاء، ما هي؟ (إملائية، نحوية، ترتيب الكلمات)
    3. نصيحة بناءة لتحسين الاستماع والكتابة
    
    اكتب ردك باللغة العربية بشكل واضح ومشجع.`);

    if (response?.status === 200 && response?.data) {
      const feedbackText = response.data.text || response.data.content || "";
      setFeedback(feedbackText);
      setShowFeedback(true);

      // Determine if correct based on similarity
      const userNormalized = userInput
        .trim()
        .toLowerCase()
        .replace(/[.,!?]/g, "");
      const correctNormalized = englishSentence
        .toLowerCase()
        .replace(/[.,!?]/g, "");
      const isCorrect =
        userNormalized === correctNormalized ||
        feedbackText.includes("صحيح") ||
        feedbackText.includes("ممتاز") ||
        feedbackText.includes("جيد جدا");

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
          تمرين الاستماع: {lessonTitles[lesson] || lesson}
        </h2>
        <p className="mt-2 text-muted-foreground">
          استمع إلى الجملة ثم اكتبها (المستوى: {level})
        </p>
      </div>

      {/* Instructions */}
      <Card className="mx-auto max-w-2xl border-primary/20 bg-primary/5">
        <CardContent className="flex items-center gap-3 p-4">
          <Info className="h-5 w-5 text-primary shrink-0" />
          <p className="text-sm text-foreground">
            استمع إلى الجملة جيدًا ثم اكتب ما سمعته في المربع أدناه.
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
          {/* Audio Player */}
          <Card className="mx-auto max-w-2xl shadow-lg">
            <CardContent className="space-y-6 p-6">
              <div className="text-center">
                <p className="mb-4 font-medium text-muted-foreground">
                  استمع إلى الجملة:
                </p>

                {/* Play Controls */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handlePlay}
                    disabled={isPlaying}
                    className="gap-2 rounded-full px-8"
                  >
                    <Volume2 className="h-5 w-5" />
                    تشغيل
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleReplay}
                    className="rounded-full bg-transparent"
                  >
                    <RotateCcw className="h-5 w-5" />
                  </Button>
                </div>

                {/* Speed Control */}
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">سرعة التشغيل:</p>
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-sm text-muted-foreground">0.5x</span>
                    <Slider
                      value={playbackSpeed}
                      onValueChange={setPlaybackSpeed}
                      min={0.5}
                      max={1.5}
                      step={0.25}
                      className="w-48"
                    />
                    <span className="text-sm text-muted-foreground">1.5x</span>
                  </div>
                  <p className="text-sm font-medium text-primary">
                    {playbackSpeed[0]}x
                  </p>
                </div>
              </div>

              {/* Show Answer Button */}
              <div className="text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="gap-2"
                >
                  <Eye className="h-4 w-4" />
                  {showAnswer ? "إخفاء الإجابة" : "إظهار تلميح"}
                </Button>
              </div>

              {showAnswer && (
                <div className="rounded-lg bg-muted p-4 text-center">
                  <p className="font-medium text-foreground" dir="ltr">
                    {englishSentence}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground" dir="rtl">
                    {arabicTranslation}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* User Input */}
          <Card className="mx-auto max-w-2xl shadow-lg">
            <CardContent className="space-y-4 p-6">
              <p className="font-medium text-foreground text-center">
                اكتب ما سمعت:
              </p>
              <Textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="...اكتب الجملة التي سمعتها هنا"
                className="min-h-24 text-lg"
                dir="ltr"
              />
              <div className="flex justify-center gap-4">
                <Button
                  onClick={handleCheck}
                  className="px-8"
                  disabled={loading || !userInput.trim()}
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
            <Card className="mx-auto max-w-2xl border-blue-200 bg-blue-50 dark:bg-blue-950">
              <CardContent className="p-6">
                <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-2">
                  التقييم:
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
