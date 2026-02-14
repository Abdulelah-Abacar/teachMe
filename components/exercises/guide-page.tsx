"use client"

import { BookOpen, HelpCircle, MessageSquare, Headphones, Languages, Lightbulb, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: BookOpen,
    title: "شرح للدرس بشكل كامل",
    description: "شرح مفصل لكل قاعدة من قواعد اللغة الإنجليزية",
  },
  {
    icon: HelpCircle,
    title: "أسئلة عن نفس القواعد التي تدرسها",
    description: "اختبر فهمك من خلال أسئلة تفاعلية متنوعة",
  },
  {
    icon: MessageSquare,
    title: "قسم المحادثة",
    description: "تدرب على النطق وسيتأكد التطبيق من لفظك",
  },
  {
    icon: Languages,
    title: "قسم الترجمة",
    description: "ترجم الجمل وتأكد من صحة ترجمتك",
  },
  {
    icon: Headphones,
    title: "قسم الاستماع",
    description: "استمع إلى الجمل واكتب ما سمعته",
  },
]

export function GuidePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Title */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground md:text-4xl">تطبيق علمني لتعليم اللغة الإنجليزية</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          من خلال هذا التطبيق تستطيع تعلم اللغة الإنجليزية من خلال خمس خطوات لكل قاعدة من قواعد اللغة الإنجليزية
        </p>
      </div>

      {/* Features */}
      <Card className="border-border/50 shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-4">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-muted/50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="border-border/50 shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-4 text-right">
            <div className="flex items-center gap-2 justify-end">
              <h2 className="text-lg font-semibold text-foreground">كيفية استخدام التطبيق</h2>
              <Lightbulb className="h-5 w-5 text-amber-500" />
            </div>

            <p className="leading-relaxed text-muted-foreground">
              يمكنك الوصول إلى هذه الأقسام من القائمة الجانبية على اليمين، أولاً اختر الدرس الذي تريده ومن ثم اضغط عليه،
              ستظهر قائمة صغيرة بخمسة أقسام: شرح الدرس والأسئلة والمحادثة والاستماع وأخيراً الترجمة.
            </p>

            <p className="leading-relaxed text-muted-foreground">
              سيظهر لك القسم الذي اخترته وذلك من خلال الذكاء الاصطناعي والذي استخدمناه ليساعدك على تعلم اللغة
              الإنجليزية.
            </p>

            <div className="flex items-center gap-2 justify-end pt-2">
              <p className="leading-relaxed text-muted-foreground">
                أيضاً في الأسفل لديك قسم <span className="font-semibold text-foreground">اسألني</span> وهذا القسم يمكنك
                من خلاله الحديث مع الذكاء الاصطناعي وسؤاله عن ماتريد أن يشرح لك أو يساعدك فيه.
              </p>
              <MessageCircle className="h-5 w-5 shrink-0 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Instruction to use sidebar */}
      <div className="text-center">
        <p className="text-muted-foreground">اختر درساً من القائمة الجانبية للبدء في التعلم</p>
      </div>
    </div>
  )
}
