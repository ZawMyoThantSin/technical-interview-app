"use client"

import { useLanguage } from "./language-provider"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import type { Question } from "@/lib/questions"
import { CheckCircle, XCircle } from "lucide-react"

interface QuestionCardProps {
  question: Question
  selectedAnswer: string | null
  isAnswered: boolean
  isCorrect: boolean
  onAnswerSelect: (answer: string) => void
  onSubmit: () => void
  onNextQuestion: () => void
}

export function QuestionCard({
  question,
  selectedAnswer,
  isAnswered,
  isCorrect,
  onAnswerSelect,
  onSubmit,
  onNextQuestion,
}: QuestionCardProps) {
  const { t } = useLanguage()
  const options = ["A", "B", "C", "D"]

  // Add safety check to prevent accessing properties of undefined
  if (!question) {
    return (
      <Card className="mb-6">
        <CardContent className="p-6 text-center">
          <p>Question data is not available.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mb-4 md:mb-6">
      <CardContent className="p-4 md:p-6">
        <div className="mb-4 md:mb-6">
          <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs md:text-sm mb-2 md:mb-3">
            {t(question.category)}
          </span>
          <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 leading-tight">{question.question}</h3>
        </div>

        <RadioGroup value={selectedAnswer || ""} className="space-y-3 md:space-y-4">
          {options.map((option) => (
            <div key={option} className="flex items-start space-x-3">
              <RadioGroupItem
                value={option}
                id={`option-${option}`}
                disabled={isAnswered}
                onClick={(e) => {
                  e.preventDefault()
                  onAnswerSelect(option)
                }}
                className="mt-1 flex-shrink-0"
              />
              <Label
                htmlFor={`option-${option}`}
                className={`flex-1 cursor-pointer text-sm md:text-base leading-relaxed ${
                  isAnswered && option === question.correctAnswer
                    ? "text-green-600 dark:text-green-400 font-medium"
                    : isAnswered && option === selectedAnswer && option !== question.correctAnswer
                      ? "text-red-600 dark:text-red-400 line-through"
                      : ""
                }`}
              >
                <span className="font-medium">{option}:</span> {question.options[option]}
              </Label>
            </div>
          ))}
        </RadioGroup>

        {isAnswered && (
          <div className="mt-4 md:mt-6 p-3 md:p-4 rounded-md flex items-start gap-2 md:gap-3 bg-primary/5">
            {isCorrect ? (
              <>
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <p className="font-medium text-green-600 dark:text-green-400 text-sm md:text-base">
                  {t("correctAnswer")}
                </p>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <p className="font-medium text-red-600 dark:text-red-400 text-sm md:text-base">
                  {t("incorrectAnswer")} {t("correctAnswerWas")} {question.correctAnswer}
                </p>
              </>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="px-4 md:px-6 py-3 md:py-4">
        {!isAnswered ? (
          <Button
            onClick={onSubmit}
            disabled={!selectedAnswer}
            className="w-full h-11 md:h-10 text-base md:text-sm"
            size="lg"
          >
            {t("submitAnswer")}
          </Button>
        ) : (
          <Button onClick={onNextQuestion} className="w-full h-11 md:h-10 text-base md:text-sm" size="lg">
            {t("nextQuestion")}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
