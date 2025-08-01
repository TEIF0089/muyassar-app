"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle, Home, Search, RefreshCw, MessageCircle } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"

export default function FundingResultPage() {
  const { t } = useLanguage()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<"success" | "failure" | null>(null)
  const [amount, setAmount] = useState("")
  const [name, setName] = useState("")

  useEffect(() => {
    const statusParam = searchParams.get("status") as "success" | "failure"
    const amountParam = searchParams.get("amount") || ""
    const nameParam = searchParams.get("name") || ""

    setStatus(statusParam)
    setAmount(amountParam)
    setName(nameParam)
  }, [searchParams])

  const content = {
    en: {
      success: {
        title: "Funding Successful!",
        message: "You've successfully funded this request.",
        details: `You have funded ${amount} to ${name}`,
        subMessage: "Your contribution will make a real difference in their life.",
      },
      failure: {
        title: "Funding Failed",
        message: "Something went wrong. Please try again later.",
        details: `Failed to process ${amount} funding to ${name}`,
        subMessage: "Don't worry, no charges were made to your account.",
      },
      actions: {
        returnHome: "Return to Homepage",
        viewOtherRequests: "View Other Requests",
        retry: "Try Again",
        contactSupport: "Contact Support",
        fundingHistory: "View Funding History",
      },
    },
    ar: {
      success: {
        title: "تم التمويل بنجاح!",
        message: "لقد قمت بتمويل هذا الطلب بنجاح.",
        details: `لقد قمت بتمويل ${amount} لـ ${name}`,
        subMessage: "مساهمتك ستحدث فرقاً حقيقياً في حياتهم.",
      },
      failure: {
        title: "فشل التمويل",
        message: "حدث خطأ ما. يرجى المحاولة مرة أخرى لاحقاً.",
        details: `فشل في معالجة تمويل ${amount} لـ ${name}`,
        subMessage: "لا تقلق، لم يتم خصم أي مبلغ من حسابك.",
      },
      actions: {
        returnHome: "العودة للصفحة الرئيسية",
        viewOtherRequests: "عرض طلبات أخرى",
        retry: "المحاولة مرة أخرى",
        contactSupport: "الاتصال بالدعم",
        fundingHistory: "عرض تاريخ التمويل",
      },
    },
  }

  const c = content[t.language as keyof typeof content]

  if (!status) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#582C1E]"></div>
      </div>
    )
  }

  const isSuccess = status === "success"

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header */}
      <header className="bg-white border-b border-[#D4B49D]/20">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-[#582C1E]">{isSuccess ? c.success.title : c.failure.title}</h1>
          </div>
          <LanguageToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <Card className="text-center">
          <CardContent className="p-12">
            {/* Success/Failure Icon */}
            <div className="flex justify-center mb-6">
              {isSuccess ? (
                <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
              ) : (
                <div className="h-24 w-24 bg-red-100 rounded-full flex items-center justify-center">
                  <XCircle className="h-12 w-12 text-red-600" />
                </div>
              )}
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-[#582C1E] mb-4">{isSuccess ? c.success.title : c.failure.title}</h2>

            {/* Message */}
            <p className="text-xl text-gray-700 mb-4">{isSuccess ? c.success.message : c.failure.message}</p>

            {/* Details */}
            <p className="text-lg text-gray-600 mb-2">{isSuccess ? c.success.details : c.failure.details}</p>

            {/* Sub Message */}
            <p className="text-sm text-gray-500 mb-8">{isSuccess ? c.success.subMessage : c.failure.subMessage}</p>

            {/* Action Buttons */}
            <div className="space-y-4">
              {isSuccess ? (
                <>
                  {/* Success Actions */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <Link href="/funder">
                      <Button className="w-full bg-[#3A6C74] hover:bg-[#582C1E]">
                        <Home className="h-4 w-4 mr-2" />
                        {c.actions.returnHome}
                      </Button>
                    </Link>
                    <Link href="/funder">
                      <Button variant="outline" className="w-full border-[#A67C52] text-[#582C1E] bg-transparent">
                        <Search className="h-4 w-4 mr-2" />
                        {c.actions.viewOtherRequests}
                      </Button>
                    </Link>
                  </div>

                  <Button variant="outline" className="w-full border-[#B8D897] text-[#582C1E] bg-[#B8D897]/10">
                    {c.actions.fundingHistory}
                  </Button>
                </>
              ) : (
                <>
                  {/* Failure Actions */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <Button onClick={() => window.history.back()} className="w-full bg-[#3A6C74] hover:bg-[#582C1E]">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      {c.actions.retry}
                    </Button>
                    <Button variant="outline" className="w-full border-[#A67C52] text-[#582C1E] bg-transparent">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      {c.actions.contactSupport}
                    </Button>
                  </div>

                  <Link href="/funder">
                    <Button variant="outline" className="w-full border-[#B8D897] text-[#582C1E] bg-[#B8D897]/10">
                      <Home className="h-4 w-4 mr-2" />
                      {c.actions.returnHome}
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Additional Success Information */}
        {isSuccess && (
          <Card className="mt-6 bg-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-800 mb-2">What happens next?</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• The applicant will be notified of your funding</li>
                    <li>• Funds will be transferred within 24 hours</li>
                    <li>• You'll receive a confirmation receipt via email</li>
                    <li>• You can track the impact of your contribution</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
