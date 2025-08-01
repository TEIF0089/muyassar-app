import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { text, context, language } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 })
    }

    const systemPrompt =
      language === "ar"
        ? `أنت مساعد ذكي متخصص في تحسين وتنقيح النصوص العربية. مهمتك هي:
1. تحويل النص المدخل إلى العربية الفصحى الواضحة والمفهومة
2. الحفاظ على المعنى الأصلي والمشاعر المعبر عنها
3. تحسين التركيب النحوي والإملائي
4. جعل النص مناسباً لطلب التمويل الرسمي
5. الحفاظ على الطابع الشخصي والإنساني للطلب

السياق: ${context || "طلب تمويل شخصي"}

قم بتنقيح النص التالي مع الحفاظ على جوهر الرسالة:`
        : `You are an AI assistant specialized in refining Arabic text. Your task is to:
1. Convert the input text to clear and understandable Modern Standard Arabic (الفصحى)
2. Preserve the original meaning and emotions expressed
3. Improve grammar and spelling
4. Make the text suitable for formal funding requests
5. Maintain the personal and human touch of the request

Context: ${context || "Personal funding request"}

Please refine the following text while preserving the core message:`

    const { text: refinedText } = await generateText({
      model: openai("gpt-4o"),
      system: systemPrompt,
      prompt: text,
      maxTokens: 500,
    })

    return NextResponse.json({
      originalText: text,
      refinedText,
      context: context || "General funding request",
    })
  } catch (error) {
    console.error("Error refining text:", error)
    return NextResponse.json({ error: "Failed to refine text" }, { status: 500 })
  }
}
