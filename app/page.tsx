"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, HandHeart, Globe, Mic, Phone, ArrowRight, Shield, Zap } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F7F7] to-white">
      {/* Header */}
      <header className="border-b border-[#D4B49D]/20 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#582C1E]">
              <HandHeart className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-[#582C1E]">{t.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link href="/auth/login">
              <Button variant="outline" className="border-[#582C1E] text-[#582C1E] bg-transparent">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-4xl font-bold text-[#582C1E] md:text-6xl">{t.title}</h2>
          <p className="mb-6 text-xl text-[#A67C52] md:text-2xl">{t.subtitle}</p>
          <p className="mb-12 text-lg text-gray-600 max-w-3xl mx-auto">{t.description}</p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/auth/login">
              <Button className="bg-[#3A6C74] hover:bg-[#582C1E] text-white px-8 py-3 text-lg">
                <Users className="h-5 w-5 mr-2" />
                {t.applicantTitle}
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button className="bg-[#B8D897] hover:bg-[#A67C52] text-[#582C1E] px-8 py-3 text-lg">
                <HandHeart className="h-5 w-5 mr-2" />
                {t.funderTitle}
              </Button>
            </Link>
          </div>

          {/* User Type Cards */}
          <div className="grid gap-6 md:grid-cols-2 mb-16">
            <Card className="group cursor-pointer border-2 border-[#D4B49D] transition-all hover:border-[#3A6C74] hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#3A6C74] group-hover:bg-[#582C1E] transition-colors">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl text-[#582C1E]">{t.applicantTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 mb-4">{t.applicantDesc}</CardDescription>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Productive families</li>
                  <li>• Students</li>
                  <li>• Elderly users</li>
                  <li>• Rural residents</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer border-2 border-[#D4B49D] transition-all hover:border-[#B8D897] hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#B8D897] group-hover:bg-[#582C1E] transition-colors">
                  <HandHeart className="h-8 w-8 text-[#582C1E] group-hover:text-white" />
                </div>
                <CardTitle className="text-xl text-[#582C1E]">{t.funderTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 mb-4">{t.funderDesc}</CardDescription>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Business people</li>
                  <li>• Social donors</li>
                  <li>• Community supporters</li>
                  <li>• Philanthropists</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-[#582C1E] mb-4">Powered by Advanced Technology</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience seamless P2P funding with AI-powered voice recognition, Saudi dialect support, and secure
              authentication.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#3A6C74]">
                <Mic className="h-8 w-8 text-white" />
              </div>
              <h4 className="mb-2 text-xl font-semibold text-[#582C1E]">{t.features.voice}</h4>
              <p className="text-gray-600 mb-4">{t.features.voiceDesc}</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• OpenAI-powered speech recognition</li>
                <li>• Saudi dialect understanding</li>
                <li>• Voice-to-text conversion</li>
                <li>• Natural language processing</li>
              </ul>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#A67C52]">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h4 className="mb-2 text-xl font-semibold text-[#582C1E]">{t.features.bilingual}</h4>
              <p className="text-gray-600 mb-4">{t.features.bilingualDesc}</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Arabic & English support</li>
                <li>• RTL text direction</li>
                <li>• Cultural localization</li>
                <li>• Persistent language selection</li>
              </ul>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#B8D897]">
                <Shield className="h-8 w-8 text-[#582C1E]" />
              </div>
              <h4 className="mb-2 text-xl font-semibold text-[#582C1E]">{t.features.secure}</h4>
              <p className="text-gray-600 mb-4">{t.features.secureDesc}</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• SMS OTP verification</li>
                <li>• No password required</li>
                <li>• Secure transactions</li>
                <li>• Privacy protection</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-16 bg-gradient-to-r from-[#582C1E] to-[#3A6C74] text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Built for the Future</h3>
          <p className="text-xl mb-8 opacity-90">Ready for mobile deployment with Flutter & OpenAI integration</p>

          <div className="grid gap-6 md:grid-cols-4 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-lg p-6">
              <Phone className="h-8 w-8 mx-auto mb-3" />
              <h4 className="font-semibold mb-2">Cross-Platform</h4>
              <p className="text-sm opacity-80">Flutter for iOS & Android</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Zap className="h-8 w-8 mx-auto mb-3" />
              <h4 className="font-semibold mb-2">AI-Powered</h4>
              <p className="text-sm opacity-80">OpenAI GPT-4 integration</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Shield className="h-8 w-8 mx-auto mb-3" />
              <h4 className="font-semibold mb-2">Secure Backend</h4>
              <p className="text-sm opacity-80">Firebase & OTP auth</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Globe className="h-8 w-8 mx-auto mb-3" />
              <h4 className="font-semibold mb-2">Localized</h4>
              <p className="text-sm opacity-80">Saudi dialect support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#F7F7F7]">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-[#582C1E] mb-4">Ready to Get Started?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already using Muyssar to access funding or support their community.
          </p>
          <Link href="/auth/login">
            <Button className="bg-[#3A6C74] hover:bg-[#582C1E] text-white px-8 py-3 text-lg">
              Start Your Journey
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
