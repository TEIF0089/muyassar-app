"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Edit3, Mic } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"
import { VoiceRecorder } from "@/components/voice-recorder"

export default function NewRequestPage() {
  const { t } = useLanguage()
  const [requestText, setRequestText] = useState("")
  const [activeTab, setActiveTab] = useState("write")

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header */}
      <header className="bg-white border-b border-[#D4B49D]/20">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <Link href="/applicant">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-lg font-semibold text-[#582C1E]">{t.newRequest.title}</h1>
          </div>
          <LanguageToggle />
        </div>
      </header>

      {/* Form */}
      <main className="container mx-auto px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-[#582C1E]">{t.newRequest.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Request Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-[#582C1E]">
                {t.newRequest.requestTitle}
              </Label>
              <Input id="title" placeholder={t.newRequest.titlePlaceholder} className="border-[#D4B49D]" />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-[#582C1E]">{t.newRequest.category}</Label>
              <Select>
                <SelectTrigger className="border-[#D4B49D]">
                  <SelectValue placeholder={t.newRequest.category} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="business">{t.categories.business}</SelectItem>
                  <SelectItem value="education">{t.categories.education}</SelectItem>
                  <SelectItem value="medical">{t.categories.medical}</SelectItem>
                  <SelectItem value="family">{t.categories.family}</SelectItem>
                  <SelectItem value="other">{t.categories.other}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-[#582C1E]">
                {t.newRequest.amount}
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder={t.newRequest.amountPlaceholder}
                className="border-[#D4B49D]"
              />
            </div>

            {/* Description - Write or Voice */}
            <div className="space-y-2">
              <Label className="text-[#582C1E]">{t.newRequest.description}</Label>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="write" className="flex items-center gap-2">
                    <Edit3 className="h-4 w-4" />
                    Write Request
                  </TabsTrigger>
                  <TabsTrigger value="voice" className="flex items-center gap-2">
                    <Mic className="h-4 w-4" />
                    Voice Request
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="write" className="mt-4">
                  <Textarea
                    value={requestText}
                    onChange={(e) => setRequestText(e.target.value)}
                    placeholder={t.newRequest.descriptionPlaceholder}
                    className="min-h-32 border-[#D4B49D]"
                  />
                </TabsContent>

                <TabsContent value="voice" className="mt-4">
                  <VoiceRecorder onTextChange={setRequestText} initialText={requestText} />
                </TabsContent>
              </Tabs>
            </div>

            {/* Final Description Display */}
            {requestText && (
              <div className="space-y-2">
                <Label className="text-[#582C1E]">Final Request Description</Label>
                <Card className="border-[#3A6C74] bg-[#3A6C74]/5">
                  <CardContent className="p-4">
                    <p className="text-[#582C1E] leading-relaxed">{requestText}</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Link href="/applicant" className="flex-1">
                <Button variant="outline" className="w-full border-[#A67C52] text-[#582C1E] bg-transparent">
                  {t.newRequest.cancel}
                </Button>
              </Link>
              <Button className="flex-1 bg-[#3A6C74] hover:bg-[#582C1E]">{t.newRequest.submit}</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
