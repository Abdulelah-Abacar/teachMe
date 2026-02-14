"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, StopCircle, RefreshCw, Loader2, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getChatCompletion,
  getTranscription,
  getTextSpeech,
  getTextCompletion,
} from "@/controller/dataFetch";

interface ConversationExerciseProps {
  lesson: string;
  level: string;
  onScoreUpdate: (correct: boolean) => void;
}

export function ConversationExercise({
  lesson,
  level,
  onScoreUpdate,
}: ConversationExerciseProps) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentence, setSentence] = useState("");
  const [assistantAnswer, setAssistantAnswer] = useState("");
  const [transcriptionLoading, setTranscriptionLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(
    null
  );
  const [mediaBlobUrl, setMediaBlobUrl] = useState<string>("");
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
        
        مثال: "I eat apples. - أنا آكل تفاحًا"`,
      },
      A2: {
        role: "user",
        content: `أعطني جملة بسيطة باللغة الإنجليزية للمستوى المتوسط الأدنى (A2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. متوسطة الطول (7-10 كلمات)
        2. تحتوي على كلمات شائعة الاستخدام
        3. مناسبة لمتعلمي اللغة العربية
        4. متعلقة بالحياة اليومية والعائلة والعمل
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "She visits her family every weekend. - هي تزور عائلتها كل نهاية أسبوع"`,
      },
      B1: {
        role: "user",
        content: `أعطني جملة باللغة الإنجليزية للمستوى المتوسط (B1) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. واضحة ومباشرة (8-12 كلمة)
        2. تحتوي على مفردات متنوعة
        3. مناسبة لمتعلمي اللغة العربية المتقدمين قليلاً
        4. يمكن أن تتناول مواضيع مثل العمل، الدراسة، الهوايات
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "If I have time tomorrow, I will go to the library. - إذا كان لدي وقت غدًا، سأذهب إلى المكتبة"`,
      },
      B2: {
        role: "user",
        content: `أعطني جملة متقدمة باللغة الإنجليزية للمستوى المتوسط الأعلى (B2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. أكثر تعقيدًا (10-15 كلمة)
        2. تحتوي على تراكيب نحوية متنوعة
        3. مناسبة لمتعلمي اللغة العربية ذوي المستوى الجيد
        4. يمكن أن تتناول مواضيع اجتماعية أو ثقافية
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Despite the heavy rain, the football match continued as scheduled. - بالرغم من المطر الغزير، استمرت مباراة كرة القدم كما هو مخطط لها"`,
      },
      C1: {
        role: "user",
        content: `أعطني جملة متطورة باللغة الإنجليزية للمستوى المتقدم (C1) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. معقدة ودقيقة (12-18 كلمة)
        2. تحتوي على مفردات متخصصة وتعابير اصطلاحية
        3. مناسبة لمتعلمي اللغة العربية المتقدمين
        4. يمكن أن تتناول مواضيع أكاديمية أو مهنية
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Having completed his research, the scientist published his findings in a reputable journal. - بعد أن أكمل بحثه، نشر العالم نتائجه في مجلة موثوقة"`,
      },
      C2: {
        role: "user",
        content: `أعطني جملة احترافية باللغة الإنجليزية للمستوى المتمكن (C2) تحتوي على ${grammarConcept}. يجب أن تكون الجملة:
        1. معقدة للغاية ودقيقة (15-20 كلمة)
        2. تحتوي على مفردات متقدمة وأساليب بلاغية
        3. مناسبة لمتعلمي اللغة العربية المتمكنين
        4. يمكن أن تتناول مواضيع فلسفية أو أدبية أو علمية متقدمة
        5. مع الترجمة العربية للجملة في النهاية بهذا الشكل: الجملة الإنجليزية - الترجمة العربية
        
        مثال: "Notwithstanding the prevailing economic uncertainties, the corporation proceeded with its strategic expansion into emerging markets. - بغض النظر عن عدم اليقين الاقتصادي السائد، شرعت الشركة في توسعها الاستراتيجي نحو الأسواق الناشئة"`,
      },
    };

    return levelPrompts[level] || levelPrompts.A1;
  };

  const getSentence = async () => {
    setAssistantAnswer("");
    setMediaBlobUrl("");
    setLoading(true);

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
    setAssistantAnswer("");
    setMediaBlobUrl("");
    setLoading(true);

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

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Use a supported audio format
      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : MediaRecorder.isTypeSupported("audio/mp4")
        ? "audio/mp4"
        : "audio/wav";

      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(chunks, { type: mimeType });
        const audioUrl = URL.createObjectURL(audioBlob);
        setMediaBlobUrl(audioUrl);

        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setSentence("");
      setAssistantAnswer("");
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert(
        "عذراً، لا يمكن الوصول إلى الميكروفون. يرجى التحقق من الأذونات في إعدادات المتصفح."
      );
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const fetchText = async () => {
    try {
      setTranscriptionLoading(true);
      const response = await getTranscription(mediaBlobUrl);

      if (response?.data?.text) {
        setSentence(response.data.text);

        // Extract only the English sentence from the message
        const englishSentence = message.split("-")[0].trim();
        getConfirmSentence(response.data.text, englishSentence);
      }
    } catch (error) {
      console.error(error);
      setTranscriptionLoading(false);
    }
  };

  const getConfirmSentence = async (
    userSentence: string,
    targetSentence: string
  ) => {
    const levelFeedback: Record<string, string> = {
      A1: "كن لطيفًا جدًا وتشجيعيًا. امدح أي محاولة حتى لو كانت بها أخطاء. صحح بلطف وبطريقة بسيطة.",
      A2: "كن تشجيعيًا ولكن قدم تصحيحات واضحة. ركز على الأخطاء الشائعة لمتعلمي اللغة العربية.",
      B1: "قدم ملاحظات متوازنة بين التشجيع والتصحيح. ناقش الأخطاء بشكل أكثر تفصيلاً.",
      B2: "قدم ملاحظات مفصلة ودقيقة. ناقش الفروق الدقيقة في النطق والاستخدام.",
      C1: "كن دقيقًا واحترافيًا في التصحيح. ناقش الفروق الدقيقة والأسلوب.",
      C2: "كن متطلبًا ودقيقًا للغاية. ناقش الجوانب الدقيقة والأسلوب المتقدم.",
    };

    const feedbackStyle = levelFeedback[level] || levelFeedback.A1;

    const response =
      await getTextCompletion(`أنت مساعد لتعليم اللغة الإنجليزية لمتعلمين عرب. 
    المستخدم في مستوى ${level}.
    ${feedbackStyle}
    
    هذه هي الجملة المستهدفة: "${targetSentence}"
    هذه هي جملة المستخدم: "${userSentence}"
    
    قيم جملة المستخدم بناءً على:
    1. الدقة النحوية
    2. النطق (استنادًا إلى النص الذي كتبه)
    3. المفردات
    4. بناء الجملة
    
    اكتب ردك باللغة العربية فقط. ابدأ بالإشارة إلى المستوى (${level}). ثم قدم تقييمًا مفيدًا.`);

    if (response?.status === 200 && response?.data) {
      const feedbackText = response.data.text || response.data.content || "";
      setAssistantAnswer(feedbackText);

      // Simple evaluation: if feedback contains positive words, consider it correct
      const isCorrect =
        feedbackText.includes("ممتاز") ||
        feedbackText.includes("جيد") ||
        feedbackText.includes("صحيح");
      onScoreUpdate(isCorrect);
    }

    setTranscriptionLoading(false);
  };

  const handlePlayAudio = () => {
    const englishSentence = message.split("-")[0].trim();
    getTextSpeech(englishSentence);
  };

  useEffect(() => {
    getSentence();
  }, [lesson, level]);

  return (
    <div className="space-y-6">
      {/* Exercise Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-primary">تمرين المحادثة</h2>
        <p className="mt-2 text-muted-foreground">
          حاول قراءة الجملة التالية (المستوى: {level})
        </p>
      </div>

      {loading && !message ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">جاري تحميل الجملة...</p>
        </div>
      ) : message ? (
        <>
          {/* Sentence Card */}
          <Card className="mx-auto max-w-2xl shadow-lg">
            <CardContent className="p-8 text-center">
              <p className="text-lg text-muted-foreground mb-4">
                بالتأكيد، إليك جملة مناسبة لمستواك:
              </p>
              <div className="space-y-4 bg-muted/50 rounded-xl p-6">
                <div className="flex items-center justify-center gap-3">
                  <p className="text-2xl font-bold text-primary" dir="ltr">
                    {message.split("-")[0].trim()}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handlePlayAudio}
                    className="h-8 w-8"
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                </div>
                {message.includes("-") && (
                  <p className="text-lg text-muted-foreground">
                    {message.split("-")[1].trim()}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recording Section */}
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">
              {isRecording
                ? "جاري التسجيل... تحدث الآن"
                : "انقر على الميكروفون لبدء التسجيل"}
            </p>

            <Button
              size="lg"
              onClick={isRecording ? handleStopRecording : handleStartRecording}
              className={cn(
                "h-20 w-20 rounded-full transition-all",
                isRecording && "bg-red-500 hover:bg-red-600 animate-pulse"
              )}
            >
              {isRecording ? (
                <StopCircle className="h-8 w-8" />
              ) : (
                <Mic className="h-8 w-8" />
              )}
            </Button>
          </div>

          {/* Audio Player */}
          {mediaBlobUrl && (
            <Card className="mx-auto max-w-md">
              <CardContent className="p-4 space-y-3">
                <p className="text-sm text-muted-foreground">
                  استمع إلى تسجيلك:
                </p>
                <audio
                  src={mediaBlobUrl}
                  controls
                  className="w-full"
                  preload="metadata"
                >
                  متصفحك لا يدعم عنصر الصوت.
                </audio>

                <Button
                  onClick={fetchText}
                  disabled={transcriptionLoading}
                  className="w-full"
                >
                  {transcriptionLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      جاري التحليل...
                    </>
                  ) : (
                    "تأكد من نطقي"
                  )}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Feedback Section */}
          {assistantAnswer && (
            <Card className="mx-auto max-w-2xl border-green-200 bg-green-50 dark:bg-green-950">
              <CardContent className="p-6 space-y-4">
                <div>
                  <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-2">
                    تقييم النطق:
                  </p>
                  <p className="text-foreground">{assistantAnswer}</p>
                </div>

                <div>
                  <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-2">
                    الجملة التي نطقتها:
                  </p>
                  <div
                    className="bg-white dark:bg-gray-900 p-3 rounded font-mono text-sm"
                    dir="ltr"
                  >
                    {sentence}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* New Sentence Button */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={getNewSentence}
              className="gap-2 bg-transparent"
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
                  أعطني جملة جديدة
                </>
              )}
            </Button>
          </div>
        </>
      ) : null}
    </div>
  );
}
