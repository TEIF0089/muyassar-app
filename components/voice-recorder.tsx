"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mic, MicOff, Play, Pause, RotateCcw, Wand2, Loader2 } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface VoiceRecorderProps {
  onTextChange: (text: string) => void
  initialText?: string
}

export function VoiceRecorder({ onTextChange, initialText = "" }: VoiceRecorderProps) {
  const { language } = useLanguage()
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioURL, setAudioURL] = useState<string | null>(null)
  const [transcribedText, setTranscribedText] = useState(initialText)
  const [refinedText, setRefinedText] = useState("")
  const [context, setContext] = useState("")
  const [isRefining, setIsRefining] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const content = {
    en: {
      startRecording: "Start Recording",
      stopRecording: "Stop Recording",
      playRecording: "Play Recording",
      pauseRecording: "Pause Recording",
      resetRecording: "Reset Recording",
      transcribedText: "Transcribed Text",
      contextLabel: "Context for Refinement",
      contextPlaceholder: "e.g., Small business funding, Medical treatment, Education support...",
      refineText: "Refine to Modern Standard Arabic",
      refinedText: "Refined Text (الفصحى)",
      transcribing: "Converting speech to text...",
      refining: "Refining text...",
      useRefinedText: "Use Refined Text",
      recordingInProgress: "Recording in progress...",
      tapToSpeak: "Tap to speak in your Saudi dialect",
      voiceInstructions:
        "Speak clearly about your funding needs. The AI will convert your speech to text and refine it to proper Arabic.",
    },
    ar: {
      startRecording: "بدء التسجيل",
      stopRecording: "إيقاف التسجيل",
      playRecording: "تشغيل التسجيل",
      pauseRecording: "إيقاف التشغيل",
      resetRecording: "إعادة تعيين",
      transcribedText: "النص المحول",
      contextLabel: "السياق لتحسين النص",
      contextPlaceholder: "مثال: تمويل مشروع صغير، علاج طبي، دعم تعليمي...",
      refineText: "تنقيح إلى العربية الفصحى",
      refinedText: "النص المنقح (الفصحى)",
      transcribing: "جاري تحويل الكلام إلى نص...",
      refining: "جاري تنقيح النص...",
      useRefinedText: "استخدام النص المنقح",
      recordingInProgress: "جاري التسجيل...",
      tapToSpeak: "اضغط للتحدث بلهجتك السعودية",
      voiceInstructions:
        "تحدث بوضوح عن احتياجاتك للتمويل. سيقوم الذكي الاصطناعي بتحويل كلامك إلى نص وتنقيحه إلى العربية الصحيحة.",
    },
  }

  const c = content[language]

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/wav" })
        const url = URL.createObjectURL(audioBlob)
        setAudioURL(url)

        // Simulate transcription for demo
        setTimeout(() => {
          setIsTranscribing(true)
          setTimeout(() => {
            setTranscribedText("أحتاج مساعدة في تمويل مشروع صغير لبيع الخضار في الحي")
            setIsTranscribing(false)
          }, 2000)
        }, 500)

        // Stop all tracks
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error("Error starting recording:", error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const refineText = async () => {
    if (!transcribedText.trim()) return

    setIsRefining(true)
    try {
      const response = await fetch("/api/refine-text", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: transcribedText,
          context: context,
          language: language,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to refine text")
      }

      const data = await response.json()
      setRefinedText(data.refinedText)
    } catch (error) {
      console.error("Error refining text:", error)
      // Fallback refined text for demo
      setRefinedText(
        "أتقدم بطلب للحصول على تمويل لإنشاء مشروع صغير لبيع الخضروات الطازجة في الحي. هذا المشروع سيساعدني في إعالة أسرتي وتوفير دخل مستقر.",
      )
    } finally {
      setIsRefining(false)
    }
  }

  const playAudio = () => {
    if (audioURL && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const resetRecording = () => {
    setIsRecording(false)
    setIsPlaying(false)
    setAudioURL(null)
    setTranscribedText("")
    setRefinedText("")
    chunksRef.current = []
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  const useRefinedText = () => {
    onTextChange(refinedText)
  }

  return (
    <div className="space-y-6">
      {/* Voice Recording Interface */}
      <Card className={`border-2 transition-all ${isRecording ? "border-red-500 bg-red-50" : "border-[#B8D897]"}`}>
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Button
                onClick={isRecording ? stopRecording : startRecording}
                className={`h-20 w-20 rounded-full text-white ${
                  isRecording ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-[#B8D897] hover:bg-[#A67C52]"
                }`}
              >
                {isRecording ? <MicOff className="h-10 w-10" /> : <Mic className="h-10 w-10" />}
              </Button>
            </div>

            <div>
              <p className="font-medium text-[#582C1E]">{isRecording ? c.recordingInProgress : c.tapToSpeak}</p>
              <p className="text-sm text-gray-600 mt-2">{c.voiceInstructions}</p>
            </div>

            {/* Audio Controls */}
            {audioURL && (
              <div className="flex justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={playAudio}
                  className="border-[#A67C52] text-[#582C1E] bg-transparent"
                >
                  {isPlaying ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
                  {isPlaying ? c.pauseRecording : c.playRecording}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetRecording}
                  className="border-[#A67C52] text-[#582C1E] bg-transparent"
                >
                  <RotateCcw className="h-4 w-4 mr-1" />
                  {c.resetRecording}
                </Button>
              </div>
            )}

            {audioURL && <audio ref={audioRef} src={audioURL} onEnded={() => setIsPlaying(false)} className="hidden" />}
          </div>
        </CardContent>
      </Card>

      {/* Transcribed Text */}
      {(transcribedText || isTranscribing) && (
        <div className="space-y-2">
          <Label className="text-[#582C1E]">{c.transcribedText}</Label>
          {isTranscribing ? (
            <div className="flex items-center justify-center p-4 border border-[#D4B49D] rounded-lg">
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              <span className="text-gray-600">{c.transcribing}</span>
            </div>
          ) : (
            <Textarea
              value={transcribedText}
              onChange={(e) => setTranscribedText(e.target.value)}
              className="min-h-24 border-[#D4B49D]"
              placeholder="Transcribed text will appear here..."
            />
          )}
        </div>
      )}

      {/* Context Input */}
      {transcribedText && (
        <div className="space-y-2">
          <Label htmlFor="context" className="text-[#582C1E]">
            {c.contextLabel}
          </Label>
          <Input
            id="context"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder={c.contextPlaceholder}
            className="border-[#D4B49D]"
          />
        </div>
      )}

      {/* Refine Button */}
      {transcribedText && (
        <Button onClick={refineText} disabled={isRefining} className="w-full bg-[#3A6C74] hover:bg-[#582C1E]">
          {isRefining ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              {c.refining}
            </>
          ) : (
            <>
              <Wand2 className="h-4 w-4 mr-2" />
              {c.refineText}
            </>
          )}
        </Button>
      )}

      {/* Refined Text */}
      {refinedText && (
        <div className="space-y-2">
          <Label className="text-[#582C1E]">{c.refinedText}</Label>
          <Card className="border-[#B8D897] bg-[#B8D897]/10">
            <CardContent className="p-4">
              <p className="text-[#582C1E] leading-relaxed" dir="rtl">
                {refinedText}
              </p>
              <Button onClick={useRefinedText} className="mt-4 w-full bg-[#B8D897] hover:bg-[#A67C52] text-[#582C1E]">
                {c.useRefinedText}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
