"use client"

import { useLanguage } from "./language-provider"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", labelKey: "allCategories" },
  { id: "java", labelKey: "java" },
  { id: "react", labelKey: "react" },
  { id: "php", labelKey: "php" },
  { id: "python", labelKey: "python" },
  { id: "html-css", labelKey: "htmlCss" },
  { id: "sql", labelKey: "sql" },
]

interface CategorySelectorProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function CategorySelector({ selectedCategory, onCategoryChange }: CategorySelectorProps) {
  const { t } = useLanguage()

  return (
    <Card className="mb-4 md:mb-6">
      <CardContent className="p-3 md:p-4">
        <h2 className="text-base md:text-lg font-semibold mb-3">{t("selectCategory")}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => onCategoryChange(category.id)}
              className="text-xs md:text-sm h-9 md:h-10 px-2 md:px-4"
              size="sm"
            >
              {t(category.labelKey)}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
