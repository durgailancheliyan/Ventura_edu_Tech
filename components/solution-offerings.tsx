'use client'

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { BookOpen, Briefcase, BookCheck, MessageCircle } from "lucide-react"

const solutions = [
  {
    icon: BookOpen,
    title: 'ACADEMIC LIFECYCLE',
    features: [
      'Enquiry & Admissions',
      'Academic Management',
      'Assessments & Examinations',
      'Graduation Workflows',
      'Outcome-Based Education (OBE)',
      'Accreditation & Compliance (NAAC)'
    ],
    color: 'bg-gold/10',
    borderColor: 'border-gold/20'
  },
  {
    icon: Briefcase,
    title: 'INSTITUTIONAL OPERATIONS',
    features: [
      'Finance Management',
      'Transport Management',
      'Hostel & Mess Administration',
      'Asset & Infrastructure Management',
      'Security & Visitor Systems',
      'Placement & Alumni'
    ],
    color: 'bg-olive/10',
    borderColor: 'border-olive/20'
  },
  {
    icon: BookCheck,
    title: 'LEARNING & ASSESSMENT',
    features: [
      'Learning Management System (course delivery)',
      'Online Examination Engine with controller oversight',
      'Automated Scheduling & Seating',
      'Result Processing & Grade Generation',
      'Invigilation Automation',
      'Performance Analytics'
    ],
    color: 'bg-sage/10',
    borderColor: 'border-sage/20'
  },
  {
    icon: MessageCircle,
    title: 'COMMUNICATION & USER PORTALS',
    features: [
      'Student, Parent & Staff Portals',
      'Two-way Communication',
      'Email, SMS & Push Notifications',
      'Real-time Alerts',
      'Announcements & Updates',
      'Progress Reports'
    ],
    color: 'bg-sky/10',
    borderColor: 'border-sky/20'
  }
]

export function SolutionOfferings() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="solutions" ref={ref} className="relative overflow-hidden bg-secondary py-24 lg:py-32">
      <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-sky/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span
            className={`mb-4 inline-block rounded-full bg-sage/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sage transition-all duration-700 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Our Solutions
          </span>
          <h2
            className={`text-4xl font-bold text-foreground sm:text-5xl transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">Solution Offerings</span>
          </h2>
          <p
            className={`mx-auto mt-6 max-w-2xl text-lg text-muted-foreground transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
            }`}
          >
            Four core pillars covering every aspect of academic management
          </p>
        </div>

        <div
          className={`grid gap-8 md:grid-cols-2 lg:grid-cols-4 transition-all duration-700 ${
            isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
          }`}
        >
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <div
                key={solution.title}
                className={`group rounded-2xl border p-8 transition-all duration-300 hover:shadow-xl hover:scale-105 ${solution.color} ${solution.borderColor} bg-card`}
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white">
                  <Icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="mb-6 font-bold text-foreground text-sm">{solution.title}</h3>
                <ul className="space-y-3">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-foreground shrink-0" />
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
