"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Shield, Globe, BookOpen, Award } from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description: "Streamline academic workflows with integrated LMS, SIS, and assessment tools.",
    color: "bg-olive/10 text-olive",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "GDPR & IT Act compliant. Student data is never sold or used for advertising.",
    color: "bg-sky/20 text-deep-green",
  },
  {
    icon: Globe,
    title: "Cloud-Native Platform",
    description: "Access anywhere, anytime. 99.9% uptime with enterprise-grade infrastructure.",
    color: "bg-gold/15 text-deep-green",
  },
  {
    icon: Award,
    title: "Trusted by Institutions",
    description: "Serving 500+ educational institutions across India with proven results.",
    color: "bg-sage/20 text-deep-green",
  },
]

export function About() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-sage/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-sky/5 blur-3xl" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <span
              className={`mb-4 inline-block rounded-full bg-olive/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-olive transition-all duration-700 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
            >
              About Us
            </span>
            <h2
              className={`mb-6 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl transition-all duration-700 ${
                isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
              }`}
            >
              <span className="text-balance">Transforming Education Through Technology</span>
            </h2>
            <p
              className={`mb-8 text-lg leading-relaxed text-muted-foreground transition-all duration-700 ${
                isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
              }`}
            >
              Ventura EduTech Pvt Ltd is an Indian Education Technology company providing a
              Unified Edutech System - a cloud-based Software as a Service (SaaS) platform
              designed for Schools, Colleges, Universities, and Educational Institutions.
            </p>
            <p
              className={`text-base leading-relaxed text-muted-foreground transition-all duration-700 ${
                isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
              }`}
            >
              Our platform integrates academic management, learning management, communication,
              assessment, administration, and reporting into one secure digital ecosystem.
            </p>
          </div>

          {/* Right: Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            }`}
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/images/about-team.jpg"
                alt="Ventura EduTech team collaborating in office"
                className="h-full w-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-olive/10" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-card p-5 shadow-xl border border-border animate-float">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gold/20">
                  <Award className="h-6 w-6 text-deep-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">500+</p>
                  <p className="text-xs text-muted-foreground">Institutions Trust Us</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className={`group rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:border-primary/30 ${
                  isVisible ? "animate-fade-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${(i + 2) * 200}ms` }}
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feature.color} transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
