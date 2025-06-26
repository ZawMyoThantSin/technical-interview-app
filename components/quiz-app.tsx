"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "./language-provider"
import { CategorySelector } from "./category-selector"
import { QuestionCard } from "./question-card"
import { questions } from "@/lib/questions"
import { Card } from "@/components/ui/card"
import { useProgress } from "./progress-provider"
import { AppHeader } from "./app-header"
import { SessionSummary } from "./session-summary"
import type { QuestionAttempt } from "./progress-provider"

export function QuizApp() {
  const { t, language } = useLanguage()
  const [category, setCategory] = useState<string>("all")
  const [currentQuestion, setCurrentQuestion] = useState<number | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState<boolean>(false)
  const [isCorrect, setIsCorrect] = useState<boolean>(false)
  const [mounted, setMounted] = useState(false)
  const [sessionAttempts, setSessionAttempts] = useState<QuestionAttempt[]>([])
  const [sessionCompleted, setSessionCompleted] = useState(false)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)

  const { recordAttempt } = useProgress()

  // Prevent hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true)
  }, [])

  // Filter questions based on category and language
  const filteredQuestions = questions.filter(
    (q) => (category === "all" || q.category === category) && q.language === language,
  )

  // Debug logging
  useEffect(() => {
    console.log({
      totalQuestions: questions.length,
      filteredCount: filteredQuestions.length,
      currentCategory: category,
      currentLanguage: language,
      availableCategories: [...new Set(questions.map((q) => q.category))],
      firstFewQuestions: questions.slice(0, 3),
    })
  }, [category, language, filteredQuestions.length])

  // Set a random question when filtered questions change
  useEffect(() => {
    if (filteredQuestions.length > 0 && !sessionCompleted) {
      const randomIndex = Math.floor(Math.random() * filteredQuestions.length)
      setCurrentQuestion(randomIndex)
      console.log("Setting current question to index:", randomIndex)
    } else {
      setCurrentQuestion(null)
      console.log("No questions available, setting currentQuestion to null")
    }
  }, [filteredQuestions, sessionCompleted])

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory)
    setSelectedAnswer(null)
    setIsAnswered(false)
  }

  const handleAnswerSelect = (answer: string) => {
    if (!isAnswered) {
      setSelectedAnswer(answer)
      // Make sure we're not automatically submitting or moving to next question
      console.log("Answer selected:", answer)
    }
  }

  const handleSubmit = () => {
    if (selectedAnswer && currentQuestion !== null && currentQuestion < filteredQuestions.length) {
      const isCorrect = selectedAnswer === filteredQuestions[currentQuestion].correctAnswer
      setIsAnswered(true)
      setIsCorrect(isCorrect)

      const currentQuestionData = filteredQuestions[currentQuestion]

      // Record this attempt in the progress tracker
      recordAttempt(currentQuestionData, selectedAnswer, isCorrect)

      // Add to session attempts
      const newAttempt: QuestionAttempt = {
        questionId: currentQuestionData.id,
        category: currentQuestionData.category,
        timestamp: Date.now(),
        isCorrect,
        selectedAnswer,
        correctAnswer: currentQuestionData.correctAnswer,
      }

      setSessionAttempts((prev) => [...prev, newAttempt])
      setQuestionsAnswered((prev) => prev + 1)

      // Check if session is complete (10 questions)
      if (questionsAnswered + 1 >= 10) {
        setSessionCompleted(true)
      }
    }
  }

  const handleNextQuestion = () => {
    setSelectedAnswer(null)
    setIsAnswered(false)
    if (filteredQuestions.length > 0) {
      const randomIndex = Math.floor(Math.random() * filteredQuestions.length)
      setCurrentQuestion(randomIndex)
    }
  }

  const startNewSession = () => {
    setSessionAttempts([])
    setQuestionsAnswered(0)
    setSessionCompleted(false)
    setSelectedAnswer(null)
    setIsAnswered(false)

    if (filteredQuestions.length > 0) {
      const randomIndex = Math.floor(Math.random() * filteredQuestions.length)
      setCurrentQuestion(randomIndex)
    }
  }

  if (!mounted) {
    return null // Prevent hydration mismatch
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 md:px-8 lg:px-12">
      <AppHeader />

      {!sessionCompleted ? (
        <>
          <div className="mb-3 md:mb-2 text-sm text-center md:text-right bg-secondary/30 rounded-lg p-2 md:p-1">
            <span className="font-medium">
              {t("questionsAnswered")}: {questionsAnswered}/10
            </span>
          </div>
          <CategorySelector selectedCategory={category} onCategoryChange={handleCategoryChange} />

          {currentQuestion !== null && filteredQuestions.length > 0 && currentQuestion < filteredQuestions.length ? (
            <QuestionCard
              question={filteredQuestions[currentQuestion]}
              selectedAnswer={selectedAnswer}
              isAnswered={isAnswered}
              isCorrect={isCorrect}
              onAnswerSelect={handleAnswerSelect}
              onSubmit={handleSubmit}
              onNextQuestion={handleNextQuestion}
            />
          ) : (
            <Card className="p-4 md:p-6 text-center">
              <p className="text-sm md:text-base">{t("noQuestionsAvailable")}</p>
            </Card>
          )}
        </>
      ) : (
        <SessionSummary attempts={sessionAttempts} onStartNewSession={startNewSession} />
      )}
    </div>
  )
}
