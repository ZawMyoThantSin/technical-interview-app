"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { Question } from "@/lib/questions"

export interface QuestionAttempt {
  questionId: string
  category: string
  timestamp: number
  isCorrect: boolean
  selectedAnswer: string
  correctAnswer: string
}

export interface CategoryStats {
  attempted: number
  correct: number
  incorrect: number
  successRate: number
}

export interface ProgressStats {
  totalAttempted: number
  totalCorrect: number
  totalIncorrect: number
  overallSuccessRate: number
  categoryStats: Record<string, CategoryStats>
  recentAttempts: QuestionAttempt[]
}

interface ProgressContextType {
  attempts: QuestionAttempt[]
  stats: ProgressStats
  recordAttempt: (question: Question, selectedAnswer: string, isCorrect: boolean) => void
  resetProgress: () => void
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined)

const STORAGE_KEY = "tech_interview_progress"

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([])
  const [stats, setStats] = useState<ProgressStats>({
    totalAttempted: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    overallSuccessRate: 0,
    categoryStats: {},
    recentAttempts: [],
  })

  // Load progress from localStorage on initial render
  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY)
    if (savedProgress) {
      try {
        const parsedProgress = JSON.parse(savedProgress) as QuestionAttempt[]
        setAttempts(parsedProgress)
        calculateStats(parsedProgress)
      } catch (error) {
        console.error("Failed to parse saved progress:", error)
      }
    }
  }, [])

  // Calculate statistics based on attempts
  const calculateStats = (attemptsData: QuestionAttempt[]) => {
    const totalAttempted = attemptsData.length
    const totalCorrect = attemptsData.filter((a) => a.isCorrect).length
    const totalIncorrect = totalAttempted - totalCorrect
    const overallSuccessRate = totalAttempted > 0 ? (totalCorrect / totalAttempted) * 100 : 0

    // Calculate stats by category
    const categoryStats: Record<string, CategoryStats> = {}

    attemptsData.forEach((attempt) => {
      if (!categoryStats[attempt.category]) {
        categoryStats[attempt.category] = {
          attempted: 0,
          correct: 0,
          incorrect: 0,
          successRate: 0,
        }
      }

      categoryStats[attempt.category].attempted += 1

      if (attempt.isCorrect) {
        categoryStats[attempt.category].correct += 1
      } else {
        categoryStats[attempt.category].incorrect += 1
      }

      categoryStats[attempt.category].successRate =
        (categoryStats[attempt.category].correct / categoryStats[attempt.category].attempted) * 100
    })

    // Get the 10 most recent attempts
    const recentAttempts = [...attemptsData].sort((a, b) => b.timestamp - a.timestamp).slice(0, 10)

    setStats({
      totalAttempted,
      totalCorrect,
      totalIncorrect,
      overallSuccessRate,
      categoryStats,
      recentAttempts,
    })
  }

  // Record a new question attempt
  const recordAttempt = (question: Question, selectedAnswer: string, isCorrect: boolean) => {
    const newAttempt: QuestionAttempt = {
      questionId: question.id,
      category: question.category,
      timestamp: Date.now(),
      isCorrect,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
    }

    const updatedAttempts = [...attempts, newAttempt]
    setAttempts(updatedAttempts)
    calculateStats(updatedAttempts)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAttempts))
  }

  // Reset all progress
  const resetProgress = () => {
    setAttempts([])
    setStats({
      totalAttempted: 0,
      totalCorrect: 0,
      totalIncorrect: 0,
      overallSuccessRate: 0,
      categoryStats: {},
      recentAttempts: [],
    })
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <ProgressContext.Provider value={{ attempts, stats, recordAttempt, resetProgress }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (context === undefined) {
    throw new Error("useProgress must be used within a ProgressProvider")
  }
  return context
}
