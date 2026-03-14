"use client"

import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  BookOpen,
  Users,
  ClipboardCheck,
  FileText,
  CreditCard,
  MessageSquare,
  Smartphone,
  BarChart3,
  Cloud,
  Settings,
} from "lucide-react"

const products = [
  {
    icon: BookOpen,
    title: "Learning Management System",
    shortTitle: "LMS",
    description: "Deliver engaging online courses, manage content libraries, track student progress with interactive modules, quizzes, and multimedia support.",
    features: ["Course Management", "Interactive Content", "Progress Tracking", "Multimedia Support"],
    color: "olive",
  },
  {
    icon: Users,
    title: "Student Information System",
    shortTitle: "SIS",
    description: "Centralize student records, enrollment data, academic history, and personal information in one secure, accessible platform.",
    features: ["Student Records", "Enrollment Management", "Academic History", "Data Security"],
    color: "sky",
  },
  {
    icon: ClipboardCheck,
    title: "Attendance & Academic Management",
    shortTitle: "Attendance",
    description: "Automate attendance tracking, manage class schedules, grading systems, and academic calendars with intelligent reporting.",
    features: ["Auto Tracking", "Schedule Management", "Grading System", "Calendar Integration"],
    color: "gold",
  },
  {
    icon: FileText,
    title: "Online Assessments & Examinations",
    shortTitle: "Exams",
    description: "Create, administer, and grade assessments online with anti-cheating measures, question banks, and automated evaluation.",
    features: ["Question Banks", "Anti-Cheating", "Auto Grading", "Result Analytics"],
    color: "sage",
  },
  {
    icon: CreditCard,
    title: "Fee Management & Billing",
    shortTitle: "Billing",
    description: "Streamline fee collection, generate invoices, track payments, and manage financial workflows with automated reminders.",
    features: ["Online Payments", "Invoice Generation", "Payment Tracking", "Auto Reminders"],
    color: "olive",
  },
  {
    icon: MessageSquare,
    title: "Parent-Teacher Communication",
    shortTitle: "Communication",
    description: "Bridge the gap between parents and teachers with real-time messaging, announcements, and progress updates.",
    features: ["Real-time Chat", "Announcements", "Progress Reports", "Event Updates"],
    color: "sky",
  },
  {
    icon: Smartphone,
    title: "Mobile Application Access",
    shortTitle: "Mobile",
    description: "Access the entire platform on-the-go with native mobile apps for students, parents, teachers, and administrators.",
    features: ["Cross Platform", "Push Notifications", "Offline Access", "Touch Optimized"],
    color: "gold",
  },
  {
    icon: BarChart3,
    title: "Analytics & Institutional Reports",
    shortTitle: "Analytics",
    description: "Gain actionable insights with comprehensive dashboards, trend analysis, and customizable institutional reports.",
    features: ["Custom Dashboards", "Trend Analysis", "Export Reports", "Data Visualization"],
    color: "sage",
  },
  {
    icon: Cloud,
    title: "Cloud Hosting & Security",
    shortTitle: "Cloud",
    description: "Enterprise-grade cloud infrastructure with SSL encryption, automated backups, and GDPR-compliant data protection.",
    features: ["SSL Encryption", "Auto Backups", "GDPR Compliant", "99.9% Uptime"],
    color: "olive",
  },
  {
    icon: Settings,
    title: "Custom Enterprise Integrations",
    shortTitle: "Custom",
    description: "Seamlessly integrate with existing institutional systems through custom APIs, webhooks, and third-party connectors.",
    features: ["Custom APIs", "Webhooks", "Third-party Connectors", "Dedicated Support"],
    color: "sky",
  },
]

const colorMap: Record<string, { bg: string; text: string; border: string; tag: string }> = {
  olive: { bg: "bg-olive/10", text: "text-olive", border: "border-olive/20", tag: "bg-olive/10 text-olive" },
  sky: { bg: "bg-sky/15", text: "text-deep-green", border: "border-sky/30", tag: "bg-sky/15 text-deep-green" },
  gold: { bg: "bg-gold/10", text: "text-deep-green", border: "border-gold/25", tag: "bg-gold/10 text-deep-green" },
  sage: { bg: "bg-sage/15", text: "text-deep-green", border: "border-sage/25", tag: "bg-sage/15 text-deep-green" },
}

export function Products() {
  const { ref, isVisible } = useScrollAnimation()
  const [activeProduct, setActiveProduct] = useState(0)

  const active = products[activeProduct]
  const colors = colorMap[active.color]
  const ActiveIcon = active.icon

  return (
    <section id="products" className="relative overflow-hidden bg-secondary py-24 lg:py-32">
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-olive/5 blur-3xl" />
      <div className="absolute bottom-20 right-20 h-56 w-56 rounded-full bg-gold/5 blur-3xl" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span
            className={`mb-4 inline-block rounded-full bg-olive/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-olive transition-all duration-700 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Products & Services
          </span>
          <h2
            className={`mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">Everything Your Institution Needs</span>
          </h2>
          <p
            className={`mx-auto max-w-2xl text-lg text-muted-foreground transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
            }`}
          >
            A comprehensive suite of 10+ integrated modules designed to digitize
            every aspect of educational management.
          </p>
        </div>

        <div
          className={`grid gap-10 lg:grid-cols-[1fr_1.5fr] items-start transition-all duration-700 ${
            isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
          }`}
        >
          {/* Product List */}
          <div className="flex flex-col gap-1.5 lg:max-h-[600px] lg:overflow-y-auto lg:pr-2 rounded-2xl bg-card p-3 border border-border shadow-sm">
            {products.map((product, i) => {
              const Icon = product.icon
              const isActive = activeProduct === i
              return (
                <button
                  key={product.title}
                  onClick={() => setActiveProduct(i)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className={`h-5 w-5 shrink-0 ${isActive ? "text-primary-foreground" : "text-muted-foreground"}`} />
                  <span className="text-sm font-medium">{product.shortTitle}</span>
                </button>
              )
            })}
          </div>

          {/* Product Detail */}
          <div className="rounded-2xl border border-border bg-card p-8 lg:p-10 shadow-sm">
            <div
              key={activeProduct}
              className="animate-fade-in"
            >
              <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${colors.bg}`}>
                <ActiveIcon className={`h-7 w-7 ${colors.text}`} />
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">{active.title}</h3>
              <p className="mb-8 text-base leading-relaxed text-muted-foreground">
                {active.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {active.features.map((f) => (
                  <span
                    key={f}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium ${colors.tag}`}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
