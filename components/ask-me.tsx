"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronRight, Send } from "lucide-react"
import { cn } from "@/lib/utils"

export function AskMe() {
  const [isOpen, setIsOpen] = useState(false)
  const [question, setQuestion] = useState("")

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:right-72 z-30">
      <div
        className={cn(
          "mx-auto max-w-4xl transition-all duration-300",
          isOpen ? "translate-y-0" : "translate-y-[calc(100%-56px)]",
        )}
      >
        {/* Toggle Bar */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between rounded-t-xl border border-b-0 bg-card px-6 py-4 shadow-lg"
        >
          <span className="font-medium text-foreground">اسألني</span>
          <ChevronRight className={cn("h-5 w-5 text-muted-foreground transition-transform", isOpen && "rotate-90")} />
        </button>

        {/* Input Area */}
        <div className="border bg-card p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="اكتب سؤالك هنا..."
              className="flex-1"
            />
            <Button size="icon" className="shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
