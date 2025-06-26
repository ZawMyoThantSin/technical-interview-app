"use client"

import { useLanguage } from "./language-provider"
import { ThemeSwitcher } from "./theme-switcher"
import { LanguageSwitcher } from "./language-switcher"
import { DashboardLink } from "./dashboard-link"
import Link from "next/link"

export function AppHeader() {
  const { t } = useLanguage()

  return (
    <header className="flex flex-col space-y-4 mb-6 md:mb-8">
      {/* Title */}
      <div className="flex justify-center md:justify-start">
        <Link href="/" className="text-2xl md:text-3xl font-bold hover:opacity-90 transition-opacity text-center">
          {t("appTitle")}
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap justify-center md:justify-end gap-2">
        <DashboardLink />
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </header>
  )
}
