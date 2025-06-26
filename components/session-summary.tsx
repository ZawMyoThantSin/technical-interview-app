"use client"

import { useLanguage } from "./language-provider"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, BarChart } from "lucide-react"
import type { QuestionAttempt } from "./progress-provider"

interface SessionSummaryProps {
  attempts: QuestionAttempt[]
  onStartNewSession: () => void
}

export function SessionSummary({ attempts, onStartNewSession }: SessionSummaryProps) {
  const { t } = useLanguage()

  const totalQuestions = attempts.length
  const correctAnswers = attempts.filter((a) => a.isCorrect).length
  const incorrectAnswers = totalQuestions - correctAnswers
  const successRate = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0

  // Group attempts by category
  const categoryStats: Record<string, { total: number; correct: number; incorrect: number; successRate: number }> = {}

  attempts.forEach((attempt) => {
    if (!categoryStats[attempt.category]) {
      categoryStats[attempt.category] = {
        total: 0,
        correct: 0,
        incorrect: 0,
        successRate: 0,
      }
    }

    categoryStats[attempt.category].total += 1
    if (attempt.isCorrect) {
      categoryStats[attempt.category].correct += 1
    } else {
      categoryStats[attempt.category].incorrect += 1
    }
  })

  // Calculate success rate for each category
  Object.keys(categoryStats).forEach((category) => {
    const stats = categoryStats[category]
    stats.successRate = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0
  })

  const categoryColors: Record<string, string> = {
    java: "bg-blue-500",
    react: "bg-cyan-500",
    php: "bg-purple-500",
    python: "bg-green-500",
    "html-css": "bg-orange-500",
    sql: "bg-red-500",
  }

  return (
    <Card className="mb-4 md:mb-6">
      <CardHeader className="pb-4 md:pb-6">
        <CardTitle className="text-xl md:text-2xl text-center">{t("sessionSummary")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 md:space-y-6 px-4 md:px-6">
        {/* Overall Performance */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          <div className="flex flex-col items-center justify-center p-3 md:p-4 bg-secondary/50 rounded-lg">
            <div className="text-xl md:text-2xl font-bold">{totalQuestions}</div>
            <div className="text-xs md:text-sm text-muted-foreground text-center">{t("totalQuestions")}</div>
          </div>
          <div className="flex flex-col items-center justify-center p-3 md:p-4 bg-secondary/50 rounded-lg">
            <div className="text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">{correctAnswers}</div>
            <div className="text-xs md:text-sm text-muted-foreground text-center">{t("correctAnswers")}</div>
          </div>
          <div className="flex flex-col items-center justify-center p-3 md:p-4 bg-secondary/50 rounded-lg">
            <div className="text-xl md:text-2xl font-bold text-red-600 dark:text-red-400">{incorrectAnswers}</div>
            <div className="text-xs md:text-sm text-muted-foreground text-center">{t("incorrectAnswers")}</div>
          </div>
        </div>

        {/* Success Rate */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <div className="font-medium flex items-center gap-2 text-sm md:text-base">
              <BarChart className="h-4 w-4 md:h-5 md:w-5" />
              {t("overallSuccessRate")}
            </div>
            <div className="text-sm md:text-base font-medium">{successRate.toFixed(1)}%</div>
          </div>
          <Progress value={successRate} className="h-2 md:h-3" />
        </div>

        {/* Category Performance */}
        {Object.keys(categoryStats).length > 0 && (
          <div className="space-y-3 md:space-y-4">
            <h3 className="font-medium text-sm md:text-base">{t("categoryPerformance")}</h3>
            {Object.entries(categoryStats).map(([category, stats]) => (
              <div key={category} className="space-y-1">
                <div className="flex justify-between items-center">
                  <div className="font-medium text-sm md:text-base">{t(category)}</div>
                  <div className="text-xs md:text-sm">
                    {stats.correct}/{stats.total} ({stats.successRate.toFixed(1)}%)
                  </div>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${categoryColors[category] || "bg-primary"}`}
                    style={{ width: `${stats.successRate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Question Review */}
        <div className="space-y-3 md:space-y-4">
          <h3 className="font-medium text-sm md:text-base">{t("questionReview")}</h3>
          <div className="space-y-2 md:space-y-3 max-h-[250px] md:max-h-[300px] overflow-y-auto pr-1 md:pr-2">
            {attempts.map((attempt, index) => (
              <div key={index} className="flex items-start gap-2 md:gap-3 p-2 md:p-3 rounded-md bg-secondary/50">
                {attempt.isCorrect ? (
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 md:h-5 md:w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div className="font-medium text-sm md:text-base">{t(attempt.category)}</div>
                    <div className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {t("question")} {index + 1}
                    </div>
                  </div>
                  <div className="text-xs md:text-sm mt-1">
                    {attempt.isCorrect
                      ? t("correctAnswerGiven")
                      : `${t("incorrectAnswerGiven")} ${attempt.correctAnswer}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="px-4 md:px-6 pt-4 md:pt-6">
        <Button onClick={onStartNewSession} className="w-full h-11 md:h-10 text-base md:text-sm" size="lg">
          {t("startNewSession")}
        </Button>
      </CardFooter>
    </Card>
  )
}
