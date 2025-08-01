"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "ar" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: any
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // Home page
    title: "Muyssar",
    subtitle: "Empowering Financial Inclusion Through P2P Funding",
    description:
      "Connect funding seekers with generous donors in a secure, voice-enabled platform supporting Saudi dialects.",
    applicantTitle: "I Need Funding",
    applicantDesc: "Submit funding requests for your family, business, or education needs",
    funderTitle: "I Want to Fund",
    funderDesc: "Support your community by funding meaningful projects and requests",
    getStarted: "Get Started",
    features: {
      voice: "Voice Recognition",
      voiceDesc: "Speak in your local Saudi dialect",
      bilingual: "Bilingual Support",
      bilingualDesc: "Arabic and English interface",
      secure: "Secure & Fast",
      secureDesc: "OTP login with mobile number",
    },

    // Common
    welcome: "Welcome back",

    // Applicant
    applicant: {
      name: "Ahmed Al-Rashid",
      newRequest: "Submit New Request",
      myRequests: "My Requests",
      voiceAssistant: "Voice Assistant",
      voiceHelp: "Speak your request in Saudi dialect",
      recentRequests: "Recent Requests",
      status: {
        approved: "Approved",
        pending: "Under Review",
        rejected: "Rejected",
      },
      requests: [
        {
          title: "Small Business Equipment",
          amount: "15,000 SAR",
          status: "approved",
          date: "2 days ago",
        },
        {
          title: "Education Support",
          amount: "8,000 SAR",
          status: "pending",
          date: "1 week ago",
        },
        {
          title: "Medical Treatment",
          amount: "12,000 SAR",
          status: "rejected",
          date: "2 weeks ago",
        },
      ],
      notifications: "Notifications",
      applicationStatus: "Application Status",
      writeRequest: "Write Request",
      speakRequest: "Speak Request",
    },

    // Funder
    funder: {
      name: "Sarah Al-Mahmoud",
      totalDonated: "Total Donated",
      beneficiaries: "Beneficiaries Supported",
      activeRequests: "Active Requests",
      searchPlaceholder: "Search funding requests...",
      filterBy: "Filter by category",
      fundingRequests: "Funding Requests",
      fundButton: "Fund This Request",
      requests: [
        {
          title: "Sewing Machine for Home Business",
          description: "I need a sewing machine to start a tailoring business from home to support my family.",
          amount: "3,500 SAR",
          category: "business",
          location: "Riyadh",
          timeAgo: "2 hours ago",
          applicant: "Fatima A.",
        },
        {
          title: "University Tuition Support",
          description: "Final year engineering student seeking support for tuition fees.",
          amount: "12,000 SAR",
          category: "education",
          location: "Jeddah",
          timeAgo: "5 hours ago",
          applicant: "Mohammed K.",
        },
        {
          title: "Medical Treatment for Child",
          description: "My child needs specialized medical treatment that insurance doesn't cover.",
          amount: "8,000 SAR",
          category: "medical",
          location: "Dammam",
          timeAgo: "1 day ago",
          applicant: "Aisha M.",
        },
      ],
      personalizedDashboard: "Dashboard",
      openRequests: "Open Funding Requests",
      filterByRegion: "Filter by region",
      filterByAmount: "Filter by amount",
      approveRequest: "Approve Request",
      chatWithApplicant: "Chat with Applicant",
      regions: {
        all: "All Regions",
        riyadh: "Riyadh",
        jeddah: "Jeddah",
        dammam: "Dammam",
        mecca: "Mecca",
        medina: "Medina",
      },
      amountRanges: {
        all: "All Amounts",
        under5k: "Under 5,000 SAR",
        range5to15k: "5,000 - 15,000 SAR",
        range15to30k: "15,000 - 30,000 SAR",
        over30k: "Over 30,000 SAR",
      },
    },

    // Categories
    categories: {
      all: "All Categories",
      business: "Small Business",
      education: "Education",
      medical: "Medical",
      family: "Family Support",
      other: "Other",
    },

    // Navigation
    nav: {
      home: "Home",
      requests: "My Requests",
      support: "Support",
      settings: "Settings",
      stats: "Stats",
    },

    // Navigation for Applicant
    navApplicant: {
      home: "Home",
      myRequests: "My Requests",
      support: "Support",
      settings: "Settings",
    },

    // Navigation for Funder
    navFunder: {
      home: "Home",
      requests: "Requests",
      stats: "Stats",
      accountSettings: "Account Settings",
    },

    // New Request Form
    newRequest: {
      title: "Submit New Funding Request",
      requestTitle: "Request Title",
      titlePlaceholder: "Brief title for your funding request",
      category: "Category",
      amount: "Amount Needed (SAR)",
      amountPlaceholder: "Enter amount in Saudi Riyals",
      description: "Description",
      descriptionPlaceholder: "Describe your funding need in detail...",
      voiceInput: "Voice Input",
      voiceHelp: "Tap to speak in your Saudi dialect",
      recording: "Recording...",
      stopRecording: "Stop Recording",
      submit: "Submit Request",
      cancel: "Cancel",
    },
  },
  ar: {
    // Home page
    title: "ميسّر",
    subtitle: "تمكين الشمول المالي من خلال التمويل المباشر",
    description: "ربط طالبي التمويل بالمتبرعين الكرماء في منصة آمنة تدعم اللهجات السعودية والتفاعل الصوتي.",
    applicantTitle: "أحتاج تمويل",
    applicantDesc: "قدم طلبات التمويل لعائلتك أو مشروعك أو احتياجاتك التعليمية",
    funderTitle: "أريد التمويل",
    funderDesc: "ادعم مجتمعك من خلال تمويل المشاريع والطلبات المهمة",
    getStarted: "ابدأ الآن",
    features: {
      voice: "التعرف على الصوت",
      voiceDesc: "تحدث بلهجتك السعودية المحلية",
      bilingual: "دعم ثنائي اللغة",
      bilingualDesc: "واجهة عربية وإنجليزية",
      secure: "آمن وسريع",
      secureDesc: "تسجيل دخول برمز التحقق ورقم الجوال",
    },

    // Common
    welcome: "أهلاً بعودتك",

    // Applicant
    applicant: {
      name: "أحمد الراشد",
      newRequest: "تقديم طلب جديد",
      myRequests: "طلباتي",
      voiceAssistant: "المساعد الصوتي",
      voiceHelp: "تحدث بطلبك باللهجة السعودية",
      recentRequests: "الطلبات الأخيرة",
      status: {
        approved: "موافق عليه",
        pending: "قيد المراجعة",
        rejected: "مرفوض",
      },
      requests: [
        {
          title: "معدات مشروع صغير",
          amount: "15,000 ريال",
          status: "approved",
          date: "منذ يومين",
        },
        {
          title: "دعم تعليمي",
          amount: "8,000 ريال",
          status: "pending",
          date: "منذ أسبوع",
        },
        {
          title: "علاج طبي",
          amount: "12,000 ريال",
          status: "rejected",
          date: "منذ أسبوعين",
        },
      ],
      notifications: "الإشعارات",
      applicationStatus: "حالة الطلب",
      writeRequest: "كتابة الطلب",
      speakRequest: "التحدث بالطلب",
    },

    // Funder
    funder: {
      name: "سارة المحمود",
      totalDonated: "إجمالي التبرعات",
      beneficiaries: "المستفيدين المدعومين",
      activeRequests: "الطلبات النشطة",
      searchPlaceholder: "البحث في طلبات التمويل...",
      filterBy: "تصفية حسب الفئة",
      fundingRequests: "طلبات التمويل",
      fundButton: "تمويل هذا الطلب",
      requests: [
        {
          title: "ماكينة خياطة لمشروع منزلي",
          description: "أحتاج ماكينة خياطة لبدء مشروع خياطة من المنزل لإعالة أسرتي.",
          amount: "3,500 ريال",
          category: "business",
          location: "الرياض",
          timeAgo: "منذ ساعتين",
          applicant: "فاطمة أ.",
        },
        {
          title: "دعم رسوم جامعية",
          description: "طالب هندسة في السنة الأخيرة يطلب الدعم لرسوم الجامعة.",
          amount: "12,000 ريال",
          category: "education",
          location: "جدة",
          timeAgo: "منذ 5 ساعات",
          applicant: "محمد ك.",
        },
        {
          title: "علاج طبي للطفل",
          description: "طفلي يحتاج علاج طبي متخصص لا يغطيه التأمين.",
          amount: "8,000 ريال",
          category: "medical",
          location: "الدمام",
          timeAgo: "منذ يوم",
          applicant: "عائشة م.",
        },
      ],
      personalizedDashboard: "لوحة التحكم",
      openRequests: "طلبات التمويل المفتوحة",
      filterByRegion: "تصفية حسب المنطقة",
      filterByAmount: "تصفية حسب المبلغ",
      approveRequest: "الموافقة على الطلب",
      chatWithApplicant: "محادثة مع المتقدم",
      regions: {
        all: "جميع المناطق",
        riyadh: "الرياض",
        jeddah: "جدة",
        dammam: "الدمام",
        mecca: "مكة",
        medina: "المدينة",
      },
      amountRanges: {
        all: "جميع المبالغ",
        under5k: "أقل من 5,000 ريال",
        range5to15k: "5,000 - 15,000 ريال",
        range15to30k: "15,000 - 30,000 ريال",
        over30k: "أكثر من 30,000 ريال",
      },
    },

    // Categories
    categories: {
      all: "جميع الفئات",
      business: "مشاريع صغيرة",
      education: "تعليم",
      medical: "طبي",
      family: "دعم أسري",
      other: "أخرى",
    },

    // Navigation
    nav: {
      home: "الرئيسية",
      requests: "طلباتي",
      support: "الدعم",
      settings: "الإعدادات",
      stats: "الإحصائيات",
    },

    // Navigation for Applicant
    navApplicant: {
      home: "الرئيسية",
      myRequests: "طلباتي",
      support: "الدعم",
      settings: "الإعدادات",
    },

    // Navigation for Funder
    navFunder: {
      home: "الرئيسية",
      requests: "الطلبات",
      stats: "الإحصائيات",
      accountSettings: "إعدادات الحساب",
    },

    // New Request Form
    newRequest: {
      title: "تقديم طلب تمويل جديد",
      requestTitle: "عنوان الطلب",
      titlePlaceholder: "عنوان مختصر لطلب التمويل",
      category: "الفئة",
      amount: "المبلغ المطلوب (ريال)",
      amountPlaceholder: "أدخل المبلغ بالريال السعودي",
      description: "الوصف",
      descriptionPlaceholder: "اوصف احتياجك للتمويل بالتفصيل...",
      voiceInput: "الإدخال الصوتي",
      voiceHelp: "اضغط للتحدث بلهجتك السعودية",
      recording: "جاري التسجيل...",
      stopRecording: "إيقاف التسجيل",
      submit: "تقديم الطلب",
      cancel: "إلغاء",
    },
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem("muyssar-language") as Language
    if (savedLanguage && (savedLanguage === "ar" || savedLanguage === "en")) {
      setLanguageState(savedLanguage)
    }
  }, [])

  // Save language to localStorage when it changes
  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("muyssar-language", lang)
  }

  const t = translations[language]

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === "ar" ? "rtl" : "ltr"}>{children}</div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
