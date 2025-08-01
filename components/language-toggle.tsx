"use client"

import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "ar" : "en")}
      className="border-[#A67C52] text-[#582C1E] hover:bg-[#A67C52]/10"
    >
      <Globe className="h-4 w-4 mr-2" />
      {language === "en" ? "العربية" : "English"}
    </Button>
  )
}
