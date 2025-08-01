"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Mic, MicOff, Volume2, VolumeX } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface ConversationalAssistantProps {
  onClose?: () => void
}

export function ConversationalAssistant({ onClose }: ConversationalAssistantProps) {
  const { language } = useLanguage()
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [conversation, setConversation] = useState([
    {
      type: "assistant",
      message: language === "ar" ? "أهلاً وسهلاً! كيف يمكنني مساعدتك اليوم؟" : "Hello! How can I help you today?",
      timestamp: new Date(),
    },
  ])

  const content = {
    en: {
      title: "Voice Assistant",
      subtitle: "Speak in your Saudi dialect",
      listening: "Listening...",
      speaking: "Speaking...",
      tapToSpeak: "Tap to speak",
      sampleResponses: [
        "I can help you submit a funding request",
        "Let me guide you through the application process",
        "Would you like to search for funding opportunities?",
        "I can explain how the funding process works",
      ],
    },
    ar: {
      title: "المساعد الصوتي",
      subtitle: "تحدث بلهجتك السعودية",
      listening: "أستمع إليك...",
      speaking: "أتحدث معك...",
      tapToSpeak: "اضغط للتحدث",
      sampleResponses: [
        "يمكنني مساعدتك في تقديم طلب تمويل",
        "دعني أرشدك خلال عملية التقديم",
        "هل تريد البحث عن فرص التمويل؟",
        "يمكنني شرح كيفية عمل عملية التمويل",
      ],
    },
  }

  const c = content[language]

  const toggleListening = () => {
    setIsListening(!isListening)
    if (!isListening) {
      // Simulate listening and response
      setTimeout(() => {
        setIsListening(false)
        const userMessage = language === "ar" ? "أريد تقديم طلب تمويل" : "I want to submit a funding request"
        const assistantResponse = c.sampleResponses[Math.floor(Math.random() * c.sampleResponses.length)]

        setConversation((prev) => [
          ...prev,
          { type: "user", message: userMessage, timestamp: new Date() },
          { type: "assistant", message: assistantResponse, timestamp: new Date() },
        ])

        // Simulate speaking response
        setIsSpeaking(true)
        setTimeout(() => setIsSpeaking(false), 3000)
      }, 2000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md bg-white">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-[#B8D897] rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-[#582C1E]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#582C1E]">{c.title}</h3>
                <p className="text-sm text-gray-600">{c.subtitle}</p>
              </div>
            </div>
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose}>
                ×
              </Button>
            )}
          </div>

          {/* Conversation */}
          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
            {conversation.map((msg, index) => (
              <div key={index} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs p-3 rounded-lg ${
                    msg.type === "user"
                      ? "bg-[#3A6C74] text-white"
                      : "bg-[#B8D897]/20 text-[#582C1E] border border-[#B8D897]"
                  }`}
                >
                  <p className="text-sm">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Voice Controls */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Button
                onClick={toggleListening}
                className={`h-16 w-16 rounded-full ${
                  isListening ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-[#B8D897] hover:bg-[#A67C52]"
                }`}
              >
                {isListening ? <MicOff className="h-8 w-8 text-white" /> : <Mic className="h-8 w-8 text-[#582C1E]" />}
              </Button>
            </div>

            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                {isSpeaking ? (
                  <Volume2 className="h-4 w-4 text-[#582C1E]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-gray-400" />
                )}
                <span className="text-sm text-gray-600">
                  {isListening ? c.listening : isSpeaking ? c.speaking : c.tapToSpeak}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
