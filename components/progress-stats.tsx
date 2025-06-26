"use client"

import { useProgress } from "./progress-provider"
import { useLanguage } from "./language-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { CheckCircle, XCircle, BarChart, Clock, RefreshCw } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { enUS, fr } from "date-fns/locale"

export function ProgressStats() {
  const { stats, resetProgress } = useProgress()
  const { t, language } = useLanguage()

  const dateLocale = language === "en" ? enUS : fr

  const categoryColors: Record<string, string> = {
    java: "bg-blue-500",
    react: "bg-cyan-500",
    php: "bg-purple-500",
    python: "bg-green-500",
    "html-css": "bg-orange-500",
    sql: "bg-red-500",
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <BarChart className="h-4 w-4 md:h-5 md:w-5" />
              {t("totalQuestions")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold">{stats.totalAttempted}</div>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center text-green-600 dark:text-green-400">
                <CheckCircle className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                <span className="text-sm md:text-base">{stats.totalCorrect}</span>
              </div>
              <div className="flex items-center text-red-600 dark:text-red-400">
                <XCircle className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                <span className="text-sm md:text-base">{stats.totalIncorrect}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <CheckCircle className="h-4 w-4 md:h-5 md:w-5" />
              {t("successRate")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold">{stats.overallSuccessRate.toFixed(1)}%</div>
            <Progress value={stats.overallSuccessRate} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <Clock className="h-4 w-4 md:h-5 md:w-5" />
              {t("recentActivity")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg md:text-2xl font-bold leading-tight">
              {stats.recentAttempts.length > 0
                ? formatDistanceToNow(stats.recentAttempts[0].timestamp, {
                    addSuffix: true,
                    locale: dateLocale,
                  })
                : t("noActivity")}
            </div>
            <div className="text-xs md:text-sm text-muted-foreground mt-1">
              {stats.recentAttempts.length > 0 ? t("lastQuestionAnswered") : ""}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base md:text-lg">{t("categoryPerformance")}</CardTitle>
        </CardHeader>
        <CardContent>
          {Object.keys(stats.categoryStats).length > 0 ? (
            <div className="space-y-3 md:space-y-4">
              {Object.entries(stats.categoryStats).map(([category, catStats]) => (
                <div key={category} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <div className="font-medium text-sm md:text-base">{t(category)}</div>
                    <div className="text-xs md:text-sm">
                      {catStats.correct}/{catStats.attempted} ({catStats.successRate.toFixed(1)}%)
                    </div>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full ${categoryColors[category] || "bg-primary"}`}
                      style={{ width: `${catStats.successRate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-muted-foreground text-sm md:text-base">{t("noCategoryData")}</div>
          )}
        </CardContent>
      </Card>

      {/* Recent Attempts */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
          <CardTitle className="text-base md:text-lg">{t("recentAttempts")}</CardTitle>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center gap-1 text-xs md:text-sm">
                <RefreshCw className="h-3 w-3 md:h-4 md:w-4" />
                {t("resetProgress")}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="mx-4 max-w-md">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-base md:text-lg">{t("resetProgressConfirm")}</AlertDialogTitle>
                <AlertDialogDescription className="text-sm md:text-base">
                  {t("resetProgressDescription")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                <AlertDialogCancel className="w-full sm:w-auto">{t("cancel")}</AlertDialogCancel>
                <AlertDialogAction onClick={resetProgress} className="w-full sm:w-auto">
                  {t("reset")}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardHeader>
        <CardContent>
          {stats.recentAttempts.length > 0 ? (
            <div className="space-y-2 md:space-y-3">
              {stats.recentAttempts.map((attempt) => (
                <div
                  key={`${attempt.questionId}-${attempt.timestamp}`}
                  className="flex items-start gap-2 md:gap-3 p-2 md:p-3 rounded-md bg-secondary/50"
                >
                  {attempt.isCorrect ? (
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 md:h-5 md:w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div className="font-medium text-sm md:text-base">{t(attempt.category)}</div>
                      <div className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                        {formatDistanceToNow(attempt.timestamp, {
                          addSuffix: true,
                          locale: dateLocale,
                        })}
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
          ) : (
            <div className="text-center py-4 text-muted-foreground text-sm md:text-base">{t("noAttemptsYet")}</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
