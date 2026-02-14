"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { AskMe } from "@/components/ask-me";
import { QuestionsExercise } from "@/components/exercises/questions-exercise";
import { ListeningExercise } from "@/components/exercises/listening-exercise";
import { ConversationExercise } from "@/components/exercises/conversation-exercise";
import { TranslationExercise } from "@/components/exercises/translation-exercise";
import { LessonExplanation } from "@/components/exercises/lesson-explanation";
import { useLevel } from "@/contexts/level-context";

export default function ExercisePage() {
  const params = useParams<{ exercise: string; lesson: string }>();
  const exercise = params.exercise;
  const lesson = params.lesson;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { level, updateScore } = useLevel();

  const handleScoreUpdate = (correct: boolean) => {
    updateScore(correct);
  };

  // Define lecture objects for each level (matching sidebar)
  const levelLectures: Record<string, Record<string, string>> = {
    A1: {
      "simple-present": "المضارع البسيط",
      "personal-pronouns": "الضمائر الشخصية",
      "basic-greetings": "التحيات الأساسية",
      "numbers-1-100": "الأرقام من ١ إلى ١٠٠",
      "common-verbs": "الأفعال الشائعة",
      "daily-routine": "الروتين اليومي",
      "family-members": "أفراد العائلة",
      "colors-and-shapes": "الألوان والأشكال",
    },
    A2: {
      "simple-past": "الماضي البسيط",
      "present-continuous": "المضارع المستمر",
      "future-with-will": "المستقبل باستخدام will",
      "comparative-adjectives": "الصفات المقارنة",
      "superlative-adjectives": "الصفات التفضيلية",
      "modal-verbs-can-could": "الأفعال الناقصة can و could",
      "telling-time": "قراءة الساعة",
      "weather-vocabulary": "مفردات الطقس",
    },
    B1: {
      "descriptive-adjectives": "الصفات والصفات الموصوفة",
      "present-perfect": "المضارع التام",
      "past-continuous": "الماضي المستمر",
      "conditional-type-1": "الجمل الشرطية النوع الأول",
      "reported-speech": "الكلام المنقول",
      "phrasal-verbs": "الأفعال المركبة",
      "connecting-ideas": "ربط الأفكار",
      "work-vocabulary": "مفردات العمل",
    },
    B2: {
      "complex-sentences": "الجمل المعقدة",
      "past-perfect": "الماضي التام",
      "future-perfect": "المستقبل التام",
      "conditional-type-2-3": "الجمل الشرطية النوع الثاني والثالث",
      "passive-voice": "المبني للمجهول",
      "relative-clauses": "الجمل الموصولة",
      "formal-writing": "الكتابة الرسمية",
      "idiomatic-expressions": "التعبيرات الاصطلاحية",
    },
    C1: {
      "advanced-connectors": "أدوات الربط المتقدمة",
      "subjunctive-mood": "صيغة التمني والترجي",
      inversion: "قلب الجملة",
      "causative-forms": "الصيغ السببية",
      "academic-vocabulary": "المفردات الأكاديمية",
      "literary-analysis": "التحليل الأدبي",
      "debate-language": "لغة المناظرة",
      "abstract-concepts": "المفاهيم المجردة",
    },
    C2: {
      "nuanced-expressions": "التعبيرات الدقيقة",
      "figurative-language": "اللغة المجازية",
      "professional-jargon": "المصطلحات المهنية",
      "translation-challenges": "تحديات الترجمة",
      "creative-writing": "الكتابة الإبداعية",
      "critical-analysis": "التحليل النقدي",
      "cultural-references": "الإشارات الثقافية",
      "mastery-exercises": "تمارين الإتقان",
    },
  };

  const renderExercise = () => {
    switch (exercise) {
      case "explanation":
        return <LessonExplanation lesson={lesson} level={level} />;
      case "questions":
        return (
          <QuestionsExercise
            lesson={lesson}
            level={level}
            onScoreUpdate={handleScoreUpdate}
          />
        );
      case "listening":
        return (
          <ListeningExercise
            lesson={lesson}
            level={level}
            onScoreUpdate={handleScoreUpdate}
          />
        );
      case "conversation":
        return (
          <ConversationExercise
            lesson={lesson}
            level={level}
            onScoreUpdate={handleScoreUpdate}
          />
        );
      case "translation":
        return (
          <TranslationExercise
            lesson={lesson}
            level={level}
            onScoreUpdate={handleScoreUpdate}
          />
        );
      default:
        return <LessonExplanation lesson={lesson} level={level} />;
    }
  };

  // Get exercise title in Arabic
  const getExerciseTitle = () => {
    const titles: Record<string, string> = {
      explanation: "شرح الدرس",
      questions: "أسئلة",
      listening: "استماع",
      conversation: "محادثة",
      translation: "ترجمة",
    };
    return titles[exercise] || "شرح الدرس";
  };

  // Get lesson title in Arabic from current level
  const getLessonTitle = () => {
    const currentLevelLectures = levelLectures[level] || levelLectures.A1;
    return currentLevelLectures[lesson] || lesson;
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:mr-72">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          showMenuButton={true}
        />

        <main className="container mx-auto px-4 py-8 pb-32">
          {/* Page Title */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">
              {getExerciseTitle()}: {getLessonTitle()}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              المستوى: {level}
            </p>
          </div>

          {renderExercise()}
        </main>
      </div>

      <AskMe />
    </div>
  );
}
