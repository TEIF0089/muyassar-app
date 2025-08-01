"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, MapPin, Clock, FileText, Play, DollarSign, CheckCircle, User } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"

// Mock data - in real app this would come from API based on ID
const mockApplicantData = {
  id: "1",
  name: "Fatima Al-Zahra",
  profilePicture: "/placeholder.svg?height=120&width=120",
  requestedAmount: "3,500 SAR",
  purpose:
    "I need a sewing machine to start a tailoring business from home to support my family of four children. This will help me generate income while taking care of my family.",
  category: "business",
  region: "Riyadh",
  city: "Al-Malaz District",
  timeOfRequest: "2 hours ago",
  supportingDocuments: [
    { type: "voice", name: "Voice Request", duration: "2:34" },
    { type: "document", name: "Business Plan.pdf", size: "245 KB" },
  ],
  applicantType: "Productive Family",
  familySize: "4 children",
  previousRequests: 0,
  verificationStatus: "Verified",
}

export default function ApplicantDetailsPage({ params }: { params: { id: string } }) {
  const { t } = useLanguage()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const content = {
    en: {
      applicantDetails: "Applicant Details",
      requestedAmount: "Requested Amount",
      fundingPurpose: "Funding Purpose",
      location: "Location",
      timeRequested: "Time Requested",
      supportingDocuments: "Supporting Documents",
      applicantInfo: "Applicant Information",
      applicantType: "Type",
      familySize: "Family Size",
      previousRequests: "Previous Requests",
      verificationStatus: "Verification",
      confirmFunding: "Confirm Funding",
      processing: "Processing...",
      playVoiceNote: "Play Voice Note",
      downloadDocument: "Download",
      verified: "Verified",
      backToRequests: "Back to Requests",
    },
    ar: {
      applicantDetails: "تفاصيل المتقدم",
      requestedAmount: "المبلغ المطلوب",
      fundingPurpose: "الغرض من التمويل",
      location: "الموقع",
      timeRequested: "وقت الطلب",
      supportingDocuments: "المستندات المرفقة",
      applicantInfo: "معلومات المتقدم",
      applicantType: "النوع",
      familySize: "حجم الأسرة",
      previousRequests: "الطلبات السابقة",
      verificationStatus: "التحقق",
      confirmFunding: "تأكيد التمويل",
      processing: "جاري المعالجة...",
      playVoiceNote: "تشغيل المذكرة الصوتية",
      downloadDocument: "تحميل",
      verified: "محقق",
      backToRequests: "العودة للطلبات",
    },
  }

  const c = content[t.language as keyof typeof content]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "business":
        return "bg-[#3A6C74] text-white"
      case "education":
        return "bg-[#B8D897] text-[#582C1E]"
      case "medical":
        return "bg-[#A67C52] text-white"
      case "family":
        return "bg-[#D4B49D] text-[#582C1E]"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleConfirmFunding = async () => {
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      // Randomly simulate success/failure for demo
      const isSuccess = Math.random() > 0.3 // 70% success rate

      if (isSuccess) {
        router.push(
          `/funder/funding-result?status=success&amount=${encodeURIComponent(mockApplicantData.requestedAmount)}&name=${encodeURIComponent(mockApplicantData.name)}`,
        )
      } else {
        router.push(
          `/funder/funding-result?status=failure&amount=${encodeURIComponent(mockApplicantData.requestedAmount)}&name=${encodeURIComponent(mockApplicantData.name)}`,
        )
      }
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header */}
      <header className="bg-white border-b border-[#D4B49D]/20">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <Link href="/funder">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-lg font-semibold text-[#582C1E]">{c.applicantDetails}</h1>
          </div>
          <LanguageToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Applicant Profile Card */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={mockApplicantData.profilePicture || "/placeholder.svg"} />
                <AvatarFallback className="bg-[#D4B49D] text-[#582C1E] text-xl">
                  {mockApplicantData.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-[#582C1E] mb-2">{mockApplicantData.name}</h2>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {mockApplicantData.region}, {mockApplicantData.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {mockApplicantData.timeOfRequest}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getCategoryColor(mockApplicantData.category)}>
                        {t.categories[mockApplicantData.category as keyof typeof t.categories]}
                      </Badge>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {c.verified}
                      </Badge>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-bold text-[#582C1E]">{mockApplicantData.requestedAmount}</p>
                    <p className="text-sm text-gray-600">{c.requestedAmount}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Funding Purpose */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-[#582C1E] flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {c.fundingPurpose}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{mockApplicantData.purpose}</p>
          </CardContent>
        </Card>

        {/* Applicant Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-[#582C1E] flex items-center gap-2">
              <User className="h-5 w-5" />
              {c.applicantInfo}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex justify-between">
                <span className="text-gray-600">{c.applicantType}:</span>
                <span className="font-medium text-[#582C1E]">{mockApplicantData.applicantType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{c.familySize}:</span>
                <span className="font-medium text-[#582C1E]">{mockApplicantData.familySize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{c.previousRequests}:</span>
                <span className="font-medium text-[#582C1E]">{mockApplicantData.previousRequests}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{c.verificationStatus}:</span>
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {c.verified}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Supporting Documents */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-[#582C1E] flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {c.supportingDocuments}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockApplicantData.supportingDocuments.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border border-[#D4B49D]/30 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {doc.type === "voice" ? (
                      <div className="h-10 w-10 bg-[#B8D897] rounded-full flex items-center justify-center">
                        <Play className="h-5 w-5 text-[#582C1E]" />
                      </div>
                    ) : (
                      <div className="h-10 w-10 bg-[#3A6C74] rounded-full flex items-center justify-center">
                        <FileText className="h-5 w-5 text-white" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-[#582C1E]">{doc.name}</p>
                      <p className="text-sm text-gray-600">{doc.type === "voice" ? doc.duration : doc.size}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="border-[#A67C52] text-[#582C1E] bg-transparent">
                    {doc.type === "voice" ? c.playVoiceNote : c.downloadDocument}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Confirm Funding Button */}
        <div className="sticky bottom-6">
          <Card className="border-2 border-[#3A6C74] bg-white shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-lg font-semibold text-[#582C1E]">
                    Fund {mockApplicantData.requestedAmount} to {mockApplicantData.name}
                  </p>
                  <p className="text-sm text-gray-600">This action cannot be undone</p>
                </div>
                <DollarSign className="h-8 w-8 text-[#3A6C74]" />
              </div>

              <Button
                onClick={handleConfirmFunding}
                disabled={isLoading}
                className="w-full bg-[#3A6C74] hover:bg-[#582C1E] h-12 text-lg"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    {c.processing}
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    {c.confirmFunding}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
