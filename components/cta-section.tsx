"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-deep-green" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(168,216,232,0.15),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(232,201,90,0.1),_transparent_60%)]" />

      <div ref={ref} className="relative mx-auto max-w-4xl px-6 text-center">
        <h2
          className={`mb-6 text-3xl font-bold text-card sm:text-4xl lg:text-5xl transition-all duration-700 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <span className="text-balance">Ready to Digitize Your Educational Ecosystem?</span>
        </h2>
        {/* <p
          className={`mx-auto mb-10 max-w-2xl text-lg text-sage/70 transition-all duration-700 ${
            isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
          }`}
        >
          Join 500+ institutions already using Ventura EduTech to transform their academic operations.
          Platform access is typically activated within 24-72 hours.
        </p> */}
        <div
          className={`flex flex-col items-center justify-center gap-4 sm:flex-row transition-all duration-700 ${
            isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
          }`}
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-gold px-8 py-4 text-base font-semibold text-deep-green transition-all duration-300 hover:shadow-xl hover:shadow-gold/25 hover:-translate-y-1"
          >
            Schedule a Demo
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="mailto:nexus@venturaedutech.com"
            className="inline-flex items-center gap-2 rounded-xl border border-sage/30 px-8 py-4 text-base font-semibold text-card transition-all duration-300 hover:bg-card/10 hover:-translate-y-1"
          >
            Talk to Sales
          </a>
        </div>
      </div>
    </section>
  )
}
