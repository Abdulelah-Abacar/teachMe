"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface LevelContextType {
  level: string
  setLevel: (level: string) => void
  score: { correct: number; total: number }
  updateScore: (correct: boolean) => void
  resetScore: () => void
}

const LevelContext = createContext<LevelContextType | undefined>(undefined)

export function LevelProvider({ children }: { children: ReactNode }) {
  const [level, setLevel] = useState("A1")
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const updateScore = (correct: boolean) => {
    setScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }))
  }

  const resetScore = () => {
    setScore({ correct: 0, total: 0 })
  }

  return (
    <LevelContext.Provider value={{ level, setLevel, score, updateScore, resetScore }}>
      {children}
    </LevelContext.Provider>
  )
}

export function useLevel() {
  const context = useContext(LevelContext)
  if (context === undefined) {
    throw new Error("useLevel must be used within a LevelProvider")
  }
  return context
}
