"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  MessageSquare,
  HelpCircle,
  Headphones,
  Languages,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLevel } from "@/contexts/level-context";

const exerciseTypes = [
  { id: "explanation", title: "شرح الدرس", icon: BookOpen },
  { id: "questions", title: "أسئلة", icon: HelpCircle },
  { id: "conversation", title: "محادثة", icon: MessageSquare },
  { id: "listening", title: "استماع", icon: Headphones },
  { id: "translation", title: "ترجمة", icon: Languages },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { level, setLevel } = useLevel();
  const [lectureObject, setLectureObject] = useState<Record<string, string>>(
    {}
  );

  // Parse current route to get active exercise and lesson
  const pathParts = pathname.split("/").filter(Boolean);
  const activeExercise = pathParts[0] || "explanation";
  const activeLesson = pathParts[1] || "";

  // Define lecture objects for each level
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
      "present-perfect": "المضارع التام",
      "past-continuous": "الماضي المستمر",
      "conditional-type-1": "الجمل الشرطية النوع الأول",
      "reported-speech": "الكلام المنقول",
      "phrasal-verbs": "الأفعال المركبة",
      "connecting-ideas": "ربط الأفكار",
      "work-vocabulary": "مفردات العمل",
      "descriptive-adjectives": "الصفات والصفات الموصوفة",
    },
    B2: {
      "past-perfect": "الماضي التام",
      "future-perfect": "المستقبل التام",
      "conditional-type-2-3": "الجمل الشرطية النوع الثاني والثالث",
      "passive-voice": "المبني للمجهول",
      "relative-clauses": "الجمل الموصولة",
      "formal-writing": "الكتابة الرسمية",
      "idiomatic-expressions": "التعبيرات الاصطلاحية",
      "complex-sentences": "الجمل المعقدة",
    },
    C1: {
      "subjunctive-mood": "صيغة التمني والترجي",
      inversion: "قلب الجملة",
      "causative-forms": "الصيغ السببية",
      "academic-vocabulary": "المفردات الأكاديمية",
      "literary-analysis": "التحليل الأدبي",
      "debate-language": "لغة المناظرة",
      "abstract-concepts": "المفاهيم المجردة",
      "advanced-connectors": "أدوات الربط المتقدمة",
    },
    C2: {
      "figurative-language": "اللغة المجازية",
      "professional-jargon": "المصطلحات المهنية",
      "translation-challenges": "تحديات الترجمة",
      "creative-writing": "الكتابة الإبداعية",
      "critical-analysis": "التحليل النقدي",
      "cultural-references": "الإشارات الثقافية",
      "mastery-exercises": "تمارين الإتقان",
      "nuanced-expressions": "التعبيرات الدقيقة",
    },
  };

  // Get the first lesson for the current level
  const getFirstLessonForLevel = (levelKey: string): string => {
    const lectures = levelLectures[levelKey];
    return Object.keys(lectures)[0] || "simple-present";
  };

  // Check if current lesson belongs to current level
  const isCurrentLessonInLevel = () => {
    if (!activeLesson || !level) return false;
    const lectures = levelLectures[level];
    return lectures && lectures[activeLesson] !== undefined;
  };

  // Update lecture object when level changes
  useEffect(() => {
    if (level && levelLectures[level]) {
      setLectureObject(levelLectures[level]);

      // If current lesson doesn't belong to the new level, redirect to first lesson of new level
      if (!isCurrentLessonInLevel() && activeLesson) {
        const firstLesson = getFirstLessonForLevel(level);
      }
    } else {
      // Default to A1 if level is invalid or not set
      setLectureObject(levelLectures.A1);
    }
  }, [level]);

  // Set initial active lesson to first lesson of current level
  useEffect(() => {
    if (!activeLesson && level) {
      const firstLesson = getFirstLessonForLevel(level);
    }
  }, []); // Run only once on mount

  // Get the active lesson, defaulting to first lesson of current level if not found
  const getActiveLesson = () => {
    if (activeLesson && isCurrentLessonInLevel()) {
      return activeLesson;
    }
    return getFirstLessonForLevel(level || "A1");
  };

  const currentActiveLesson = getActiveLesson();

  const handleLevelChange = (newLevel: string) => {
    setLevel(newLevel);

    // Get the first lesson for the new level
    const firstLesson = getFirstLessonForLevel(newLevel);

    // Redirect to the first lesson of the new level
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed right-0 top-0 z-40 h-screen w-72 border-l bg-sidebar transition-transform duration-300",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b p-4">
            <span className="text-lg font-semibold text-sidebar-foreground">
              قائمة الدروس
            </span>
            <div className="flex items-center gap-2">
              <Select value={level} onValueChange={handleLevelChange}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A1">A1</SelectItem>
                  <SelectItem value="A2">A2</SelectItem>
                  <SelectItem value="B1">B1</SelectItem>
                  <SelectItem value="B2">B2</SelectItem>
                  <SelectItem value="C1">C1</SelectItem>
                  <SelectItem value="C2">C2</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 lg:hidden"
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Exercise Types - Now using Links */}
          <div className="border-b p-3">
            <div className="flex flex-wrap gap-2">
              {exerciseTypes.map((type) => {
                const Icon = type.icon;
                const isActive = activeExercise === type.id;
                return (
                  <Link
                    key={type.id}
                    href={`/${type.id}/${currentActiveLesson}`}
                    onClick={handleLinkClick}
                  >
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className={cn(
                        "flex items-center gap-2",
                        isActive && "bg-primary text-primary-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-xs">{type.title}</span>
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Topics List - Dynamic based on level, using Links */}
          <nav className="flex-1 overflow-y-auto custom-scrollbar p-3">
            <ul className="space-y-1">
              {Object.entries(lectureObject).map(
                ([lectureNameEn, lectureName]) => (
                  <li key={lectureNameEn}>
                    <Link
                      href={`/${activeExercise}/${lectureNameEn}`}
                      onClick={handleLinkClick}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        currentActiveLesson === lectureNameEn
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                      )}
                    >
                      <span>{lectureName}</span>
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
}
