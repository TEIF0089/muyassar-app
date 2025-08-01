"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Home,
  Search,
  BarChart3,
  Settings,
  Bell,
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  MessageCircle,
  User,
  Eye,
} from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"

export default function FunderDashboard() {
  const { t } = useLanguage()
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedAmount, setSelectedAmount] = useState("all")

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

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header with Personalized Profile */}
      <header className="bg-white border-b border-[#D4B49D]/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <Avatar className="h-12 w-12">
                <AvatarImage src="/placeholder.svg?height=48&width=48" />
                <AvatarFallback className="bg-[#582C1E] text-white">سم</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-gray-600">{t.welcome}</p>
                <h1 className="text-lg font-semibold text-[#582C1E]">{t.funder.name}</h1>
                <p className="text-xs text-gray-500">Social Donor • Jeddah</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Summary */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid gap-4 mb-6 md:grid-cols-3">
          <Card className="bg-[#582C1E] text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <DollarSign className="h-8 w-8" />
                <div>
                  <p className="text-sm opacity-90">{t.funder.totalDonated}</p>
                  <p className="text-2xl font-bold">45,000 SAR</p>
                  <p className="text-xs opacity-75">+12% this month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#3A6C74] text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <User className="h-8 w-8" />
                <div>
                  <p className="text-sm opacity-90">{t.funder.beneficiaries}</p>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs opacity-75">Families & Students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#B8D897] text-[#582C1E]">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Clock className="h-8 w-8" />
                <div>
                  <p className="text-sm opacity-90">{t.funder.activeRequests}</p>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-xs opacity-75">Awaiting review</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Advanced Filtering Options */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-[#582C1E]">Filter Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input placeholder={t.funder.searchPlaceholder} className="border-[#D4B49D] pl-10" />
              </div>

              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="border-[#D4B49D]">
                  <SelectValue placeholder={t.funder.filterByRegion} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.funder.regions.all}</SelectItem>
                  <SelectItem value="riyadh">{t.funder.regions.riyadh}</SelectItem>
                  <SelectItem value="jeddah">{t.funder.regions.jeddah}</SelectItem>
                  <SelectItem value="dammam">{t.funder.regions.dammam}</SelectItem>
                  <SelectItem value="mecca">{t.funder.regions.mecca}</SelectItem>
                  <SelectItem value="medina">{t.funder.regions.medina}</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="border-[#D4B49D]">
                  <SelectValue placeholder={t.funder.filterBy} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.categories.all}</SelectItem>
                  <SelectItem value="business">{t.categories.business}</SelectItem>
                  <SelectItem value="education">{t.categories.education}</SelectItem>
                  <SelectItem value="medical">{t.categories.medical}</SelectItem>
                  <SelectItem value="family">{t.categories.family}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedAmount} onValueChange={setSelectedAmount}>
                <SelectTrigger className="border-[#D4B49D]">
                  <SelectValue placeholder={t.funder.filterByAmount} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.funder.amountRanges.all}</SelectItem>
                  <SelectItem value="under5k">{t.funder.amountRanges.under5k}</SelectItem>
                  <SelectItem value="range5to15k">{t.funder.amountRanges.range5to15k}</SelectItem>
                  <SelectItem value="range15to30k">{t.funder.amountRanges.range15to30k}</SelectItem>
                  <SelectItem value="over30k">{t.funder.amountRanges.over30k}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Feed of Open Funding Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#582C1E] flex items-center gap-2">
              <Search className="h-5 w-5" />
              {t.funder.openRequests}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {t.funder.requests.map((request: any, index: number) => (
              <div key={index} className="border border-[#D4B49D]/30 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={`/placeholder.svg?height=40&width=40&query=saudi+person+${index}`} />
                      <AvatarFallback className="bg-[#D4B49D] text-[#582C1E]">
                        {request.applicant.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#582C1E] mb-2">{request.title}</h3>
                      <p className="text-gray-600 mb-3">{request.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {request.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {request.timeAgo}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {request.applicant}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#582C1E] mb-2">{request.amount}</p>
                    <Badge className={getCategoryColor(request.category)}>
                      {t.categories[request.category as keyof typeof t.categories]}
                    </Badge>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-100">
                  <Link href={`/funder/request/${index + 1}`} className="flex-1">
                    <Button className="w-full bg-[#3A6C74] hover:bg-[#582C1E]">
                      <Eye className="h-4 w-4 mr-2" />
                      Fund This Request
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="border-[#A67C52] text-[#582C1E] hover:bg-[#A67C52]/10 bg-transparent"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {t.funder.chatWithApplicant}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation - Funder Specific */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4B49D]/20 pb-safe">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-[#582C1E]">
              <Home className="h-5 w-5" />
              <span className="text-xs">{t.navFunder.home}</span>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-gray-500">
              <Search className="h-5 w-5" />
              <span className="text-xs">{t.navFunder.requests}</span>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-gray-500">
              <BarChart3 className="h-5 w-5" />
              <span className="text-xs">{t.navFunder.stats}</span>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-gray-500">
              <Settings className="h-5 w-5" />
              <span className="text-xs">{t.navFunder.accountSettings}</span>
            </Button>
          </div>
        </div>
      </nav>
    </div>
  )
}
