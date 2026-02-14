"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ChevronDown, Loader2 } from "lucide-react";
import { getTextCompletion } from "@/controller/dataFetch";
import ReactMarkdown from "react-markdown";

interface LessonExplanationProps {
  lesson: string;
  level: string;
}

export function LessonExplanation({ lesson, level }: LessonExplanationProps) {
  const [explanation, setExplanation] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [expandedContent, setExpandedContent] = useState<string>("");
  const [loadingMore, setLoadingMore] = useState<boolean>(false);

  useEffect(() => {
    loadExplanation();
  }, [lesson, level]);

  const loadExplanation = async () => {
    setLoading(true);
    setError("");
    setExpandedContent("");

    const prompt = `أنت معلم لغة إنجليزية متخصص. قدم شرحاً تفصيلياً لدرس "${lesson}" للمستوى ${level}.

الشرح يجب أن يكون:
- باللغة العربية
- مناسب لمستوى ${level}
- يحتوي على أمثلة واضحة بالإنجليزية مع ترجمتها
- منظم بشكل جيد مع عناوين فرعية
- يشمل القواعد الأساسية وكيفية الاستخدام
- أمثلة متعددة لتوضيح المفهوم

استخدم تنسيق Markdown في الشرح.`;

    try {
      const response = await getTextCompletion(prompt);

      if (response?.status === 200 && response?.data) {
        setExplanation(response.data);
      } else {
        setError("حدث خطأ في تحميل الشرح. يرجى المحاولة مرة أخرى.");
      }
    } catch (err) {
      console.error("Error loading explanation:", err);
      setError("حدث خطأ في الاتصال بالخادم. يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  const loadMoreContent = async () => {
    setLoadingMore(true);

    const prompt = `بناءً على الشرح السابق لدرس "${lesson}" للمستوى ${level}، قدم معلومات إضافية تشمل:

- تمارين تطبيقية
- أخطاء شائعة وكيفية تجنبها
- نصائح للحفظ والممارسة
- أمثلة متقدمة أكثر

استخدم تنسيق Markdown في الشرح.`;

    try {
      const response = await getTextCompletion(prompt);

      if (response?.status === 200 && response?.data) {
        setExpandedContent(response.data.text || response.data.content || "");
      }
    } catch (err) {
      console.error("Error loading more content:", err);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Exercise Title */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary">{lesson}</h2>
        <Badge variant="outline" className="px-3 py-1">
          المستوى: {level}
        </Badge>
      </div>

      {/* Lesson Content */}
      <Card className="shadow-lg">
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b">
            <BookOpen className="h-6 w-6 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              شرح مناسب لمستواك الحالي
            </h3>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">جاري تحميل الشرح...</p>
            </div>
          ) : error ? (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-center">
              <p className="text-destructive">{error}</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={loadExplanation}
              >
                إعادة المحاولة
              </Button>
            </div>
          ) : (
            <>
              <div className="prose prose-slate max-w-none dark:prose-invert">
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="text-2xl font-bold text-primary mb-4">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-xl font-bold text-primary mb-3 mt-6">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-lg font-semibold text-primary mb-2 mt-4">
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="text-foreground leading-relaxed mb-4">
                        {children}
                      </p>
                    ),
                    ul: ({ children }) => (
                      <ul className="space-y-2 mr-6 mb-4">{children}</ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="space-y-2 mr-6 mb-4 list-decimal">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className="text-foreground">{children}</li>
                    ),
                    code: ({ children, className }) => {
                      const isInline = !className;
                      return isInline ? (
                        <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                          {children}
                        </code>
                      ) : (
                        <code className="block bg-muted rounded-lg p-4 text-sm font-mono overflow-x-auto">
                          {children}
                        </code>
                      );
                    },
                    pre: ({ children }) => (
                      <pre className="bg-muted rounded-lg p-4 overflow-x-auto mb-4">
                        {children}
                      </pre>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-r-4 border-primary bg-muted/50 pr-4 py-2 mb-4 italic">
                        {children}
                      </blockquote>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-bold text-primary">
                        {children}
                      </strong>
                    ),
                  }}
                >
                  {explanation}
                </ReactMarkdown>
              </div>

              {expandedContent && (
                <div className="border-t pt-6 mt-6">
                  <div className="prose prose-slate max-w-none dark:prose-invert">
                    <ReactMarkdown
                      components={{
                        h1: ({ children }) => (
                          <h1 className="text-2xl font-bold text-primary mb-4">
                            {children}
                          </h1>
                        ),
                        h2: ({ children }) => (
                          <h2 className="text-xl font-bold text-primary mb-3 mt-6">
                            {children}
                          </h2>
                        ),
                        h3: ({ children }) => (
                          <h3 className="text-lg font-semibold text-primary mb-2 mt-4">
                            {children}
                          </h3>
                        ),
                        p: ({ children }) => (
                          <p className="text-foreground leading-relaxed mb-4">
                            {children}
                          </p>
                        ),
                        ul: ({ children }) => (
                          <ul className="space-y-2 mr-6 mb-4">{children}</ul>
                        ),
                        li: ({ children }) => (
                          <li className="text-foreground">{children}</li>
                        ),
                        code: ({ children, className }) => {
                          const isInline = !className;
                          return isInline ? (
                            <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                              {children}
                            </code>
                          ) : (
                            <code className="block bg-muted rounded-lg p-4 text-sm font-mono overflow-x-auto">
                              {children}
                            </code>
                          );
                        },
                        strong: ({ children }) => (
                          <strong className="font-bold text-primary">
                            {children}
                          </strong>
                        ),
                      }}
                    >
                      {expandedContent}
                    </ReactMarkdown>
                  </div>
                </div>
              )}

              {!expandedContent && (
                <div className="flex justify-center pt-4">
                  <Button
                    className="gap-2"
                    onClick={loadMoreContent}
                    disabled={loadingMore}
                  >
                    {loadingMore ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        جاري التحميل...
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        اشرح لي المزيد
                      </>
                    )}
                  </Button>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
