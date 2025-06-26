"use client"

import { useLanguage } from "./language-provider"
import { Button } from "@/components/ui/button"
import { BarChart3 } from "lucide-react"
import Link from "next/link"

export function DashboardLink() {
  const { t } = useLanguage()

  return (
    <Button variant="outline" size="sm" asChild>
      <Link href="/dashboard" className="flex items-center gap-2">
        <BarChart3 className="h-4 w-4" />
        <span>{t("dashboard")}</span>
      </Link>
    </Button>
  )
}
