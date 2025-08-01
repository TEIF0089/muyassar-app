"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HandHeart, Phone, Shield, ArrowRight, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"

export default function LoginPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [otp, setOtp] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [userType, setUserType] = useState<"applicant" | "funder" | null>(null)

  const content = {
    en: {
      title: "Welcome to Muyssar",
      subtitle: "Secure login with your phone number",
      phoneLabel: "Phone Number",
      phonePlaceholder: "Enter your Saudi phone number",
      otpLabel: "Verification Code",
      otpPlaceholder: "Enter 6-digit code",
      sendOtp: "Send Verification Code",
      verifyOtp: "Verify & Login",
      resendOtp: "Resend Code",
      otpSent: "We've sent a verification code to",
      chooseType: "I am a:",
      applicantType: "Funding Applicant",
      funderType: "Funder/Donor",
      features: {
        secure: "Secure OTP Authentication",
        noPassword: "No passwords required",
        quickAccess: "Quick & easy access",
      },
    },
    ar: {
      title: "أهلاً بك في ميسّر",
      subtitle: "تسجيل دخول آمن برقم الهاتف",
      phoneLabel: "رقم الهاتف",
      phonePlaceholder: "أدخل رقم هاتفك السعودي",
      otpLabel: "رمز التحقق",
      otpPlaceholder: "أدخل الرمز المكون من 6 أرقام",
      sendOtp: "إرسال رمز التحقق",
      verifyOtp: "التحقق وتسجيل الدخول",
      resendOtp: "إعادة إرسال الرمز",
      otpSent: "لقد أرسلنا رمز التحقق إلى",
      chooseType: "أنا:",
      applicantType: "طالب تمويل",
      funderType: "ممول/متبرع",
      features: {
        secure: "مصادقة آمنة برمز التحقق",
        noPassword: "لا حاجة لكلمات مرور",
        quickAccess: "وصول سريع وسهل",
      },
    },
  }

  const c = content[t.language as keyof typeof content]

  const handleSendOtp = async () => {
    if (!phoneNumber || !userType) return

    setIsLoading(true)
    // Simulate OTP sending
    setTimeout(() => {
      setStep("otp")
      setIsLoading(false)
    }, 1500)
  }

  const handleVerifyOtp = async () => {
    if (!otp) return

    setIsLoading(true)
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false)
      // Navigate based on user type
      if (userType === "applicant") {
        router.push("/applicant")
      } else {
        router.push("/funder")
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F7F7] to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#582C1E]">
              <HandHeart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-[#582C1E] mb-2">{c.title}</h1>
          <p className="text-gray-600">{c.subtitle}</p>
          <div className="flex justify-center mt-4">
            <LanguageToggle />
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center text-[#582C1E]">
              {step === "phone" ? "Phone Verification" : "Enter Verification Code"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === "phone" ? (
              <>
                {/* User Type Selection */}
                <div className="space-y-3">
                  <Label className="text-[#582C1E]">{c.chooseType}</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant={userType === "applicant" ? "default" : "outline"}
                      onClick={() => setUserType("applicant")}
                      className={
                        userType === "applicant"
                          ? "bg-[#3A6C74] hover:bg-[#582C1E]"
                          : "border-[#D4B49D] text-[#582C1E] bg-transparent"
                      }
                    >
                      {c.applicantType}
                    </Button>
                    <Button
                      variant={userType === "funder" ? "default" : "outline"}
                      onClick={() => setUserType("funder")}
                      className={
                        userType === "funder"
                          ? "bg-[#B8D897] hover:bg-[#A67C52] text-[#582C1E]"
                          : "border-[#D4B49D] text-[#582C1E] bg-transparent"
                      }
                    >
                      {c.funderType}
                    </Button>
                  </div>
                </div>

                {/* Phone Number Input */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#582C1E]">
                    {c.phoneLabel}
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder={c.phonePlaceholder}
                      className="border-[#D4B49D] pl-10"
                      dir="ltr"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleSendOtp}
                  disabled={!phoneNumber || !userType || isLoading}
                  className="w-full bg-[#3A6C74] hover:bg-[#582C1E]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      {c.sendOtp}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </>
            ) : (
              <>
                {/* OTP Input */}
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-600">
                    {c.otpSent} <span className="font-medium text-[#582C1E]">{phoneNumber}</span>
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-[#582C1E]">
                    {c.otpLabel}
                  </Label>
                  <Input
                    id="otp"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder={c.otpPlaceholder}
                    className="border-[#D4B49D] text-center text-lg tracking-widest"
                    maxLength={6}
                    dir="ltr"
                  />
                </div>

                <Button
                  onClick={handleVerifyOtp}
                  disabled={otp.length !== 6 || isLoading}
                  className="w-full bg-[#3A6C74] hover:bg-[#582C1E]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      {c.verifyOtp}
                    </>
                  )}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setStep("phone")}
                  className="w-full border-[#A67C52] text-[#582C1E] bg-transparent"
                >
                  {c.resendOtp}
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div>
            <Shield className="h-6 w-6 text-[#3A6C74] mx-auto mb-2" />
            <p className="text-xs text-gray-600">{c.features.secure}</p>
          </div>
          <div>
            <Phone className="h-6 w-6 text-[#A67C52] mx-auto mb-2" />
            <p className="text-xs text-gray-600">{c.features.noPassword}</p>
          </div>
          <div>
            <ArrowRight className="h-6 w-6 text-[#B8D897] mx-auto mb-2" />
            <p className="text-xs text-gray-600">{c.features.quickAccess}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
