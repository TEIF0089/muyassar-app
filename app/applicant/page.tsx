"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Home, Plus, FileText, Settings, Bell, Mic, MessageSquare, Edit3 } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"
import { ConversationalAssistant } from "@/components/conversational-assistant"

export default function ApplicantDashboard() {
  const { t } = useLanguage()
  const [showAssistant, setShowAssistant] = useState(false)
  const [notifications] = useState([
    {
      id: 1,
      message: "Your request for Small Business Equipment has been approved!",
      type: "success",
      time: "2 hours ago",
    },
    { id: 2, message: "Education Support request is under review", type: "info", time: "1 day ago" },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-[#B8D897] text-[#582C1E]"
      case "pending":
        return "bg-[#A67C52] text-white"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-l-[#B8D897] bg-green-50"
      case "info":
        return "border-l-[#3A6C74] bg-blue-50"
      case "warning":
        return "border-l-[#A67C52] bg-yellow-50"
      default:
        return "border-l-gray-300 bg-gray-50"
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header with Profile */}
      <header className="bg-white border-b border-[#D4B49D]/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src="/placeholder.svg?height=48&width=48" />
                <AvatarFallback className="bg-[#582C1E] text-white">أح</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-gray-600">{t.welcome}</p>
                <h1 className="text-lg font-semibold text-[#582C1E]">{t.applicant.name}</h1>
                <p className="text-xs text-gray-500">Productive Family • Riyadh</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-4 w-4" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs"></span>
                  )}
                </Button>
              </div>
              <LanguageToggle />
              <Link href="/auth/login">
                <Button variant="outline" size="sm" className="border-[#A67C52] text-[#582C1E] bg-transparent">
                  Logout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 pb-20">
        {/* Notifications */}
        {notifications.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-[#582C1E] flex items-center gap-2">
                <Bell className="h-5 w-5" />
                {t.applicant.notifications}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 border-l-4 rounded-r-lg ${getNotificationColor(notification.type)}`}
                >
                  <p className="text-sm font-medium text-gray-800">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid gap-4 mb-6 md:grid-cols-2">
          <Link href="/applicant/new-request">
            <Card className="cursor-pointer border-2 border-[#3A6C74] bg-[#3A6C74] text-white transition-all hover:bg-[#582C1E] group">
              <CardContent className="flex items-center gap-4 p-6">
                <Plus className="h-8 w-8" />
                <div className="flex-1">
                  <h3 className="font-semibold">{t.applicant.newRequest}</h3>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                      <Edit3 className="h-4 w-4 mr-1" />
                      Write Request
                    </Button>
                    <Button size="sm" variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                      <Mic className="h-4 w-4 mr-1" />
                      Voice Request
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card
            className="cursor-pointer border-2 border-[#B8D897] bg-[#B8D897] transition-all hover:bg-[#A67C52] group"
            onClick={() => setShowAssistant(true)}
          >
            <CardContent className="flex items-center gap-4 p-6">
              <MessageSquare className="h-8 w-8 text-[#582C1E]" />
              <div>
                <h3 className="font-semibold text-[#582C1E]">{t.applicant.voiceAssistant}</h3>
                <p className="text-sm text-[#582C1E]/70">{t.applicant.voiceHelp}</p>
                <p className="text-xs text-[#582C1E]/60 mt-1">Saudi Dialect Supported</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Application Status Overview */}
        <div className="grid gap-4 mb-6 md:grid-cols-3">
          <Card className="bg-[#B8D897]/20 border-[#B8D897]">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-[#582C1E]">2</div>
              <div className="text-sm text-gray-600">Approved</div>
            </CardContent>
          </Card>
          <Card className="bg-[#A67C52]/20 border-[#A67C52]">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-[#582C1E]">1</div>
              <div className="text-sm text-gray-600">Under Review</div>
            </CardContent>
          </Card>
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-[#582C1E]">1</div>
              <div className="text-sm text-gray-600">Rejected</div>
            </CardContent>
          </Card>
        </div>

        {/* Previous Request Statuses */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#582C1E] flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {t.applicant.recentRequests}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {t.applicant.requests.map((request: any, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-[#D4B49D]/30 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-[#582C1E]">{request.title}</h4>
                  <p className="text-sm text-gray-600">
                    {request.amount} • {request.date}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={getStatusColor(request.status)}>
                      {t.applicant.status[request.status as keyof typeof t.applicant.status]}
                    </Badge>
                    {request.status === "approved" && (
                      <span className="text-xs text-green-600">✓ Funds transferred</span>
                    )}
                  </div>
                </div>
                <Button variant="outline" size="sm" className="border-[#A67C52] text-[#582C1E] bg-transparent">
                  View Details
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation - Applicant Specific */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4B49D]/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-[#582C1E]">
              <Home className="h-5 w-5" />
              <span className="text-xs">Home</span>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-gray-500">
              <FileText className="h-5 w-5" />
              <span className="text-xs">My Requests</span>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-gray-500">
              <MessageSquare className="h-5 w-5" />
              <span className="text-xs">Support</span>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1 text-gray-500">
              <Settings className="h-5 w-5" />
              <span className="text-xs">Settings</span>
            </Button>
          </div>
        </div>
      </nav>

      {/* Conversational Assistant Modal */}
      {showAssistant && <ConversationalAssistant onClose={() => setShowAssistant(false)} />}
    </div>
  )
}
