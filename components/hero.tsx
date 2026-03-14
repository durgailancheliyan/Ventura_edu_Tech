"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Play } from "lucide-react"

const words = ["Schools", "Colleges", "Universities", "Institutions"]

export function Hero() {
  const [currentWord, setCurrentWord] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-education.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-deep-green/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(168,216,232,0.15),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(232,201,90,0.1),_transparent_60%)]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl animate-float" />
      <div className="absolute bottom-20 left-20 h-48 w-48 rounded-full bg-sky/10 blur-3xl animate-float animation-delay-400" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-7xl px-6 pt-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <div
              className={`mb-8 inline-flex items-center gap-2 rounded-full border border-sage/30 bg-sage/10 px-4 py-2 backdrop-blur-sm transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
              <span className="text-sm font-medium text-sage">Cloud-Based SaaS Platform</span>
            </div>

            {/* Heading */}
            <h1
              className={`w-[104%] mb-6 text-4xl font-bold leading-tight tracking-tight text-card sm:text-5xl lg:text-7xl transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="text-balance">Unified Edutech System for</span>{" "}
              <span className="relative inline-block">
                <span
                  key={currentWord}
                  className="inline-block text-gold animate-fade-in"
                >
                  {words[currentWord]}
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className={`mb-10 max-w-xl text-lg leading-relaxed text-sage/90 sm:text-xl transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Integrate academic management, learning, assessments, communication,
              and reporting into one secure digital ecosystem.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-col gap-4 sm:flex-row transition-all duration-700 delay-600 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-8 py-4 text-base font-semibold text-deep-green transition-all duration-300 hover:shadow-xl hover:shadow-gold/25 hover:-translate-y-1"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#products"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-sage/30 bg-card/5 px-8 py-4 text-base font-semibold text-card backdrop-blur-sm transition-all duration-300 hover:bg-card/10 hover:-translate-y-1"
              >
                <Play className="h-4 w-4 text-gold" />
                Explore Products
              </a>
            </div>

            {/* Trust indicators */}
            <div
              className={`mt-16 flex flex-wrap items-center gap-8 transition-all duration-700 delay-800 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {/* {[
                { number: "500+", label: "Institutions" },
                { number: "1M+", label: "Students" },
                { number: "99.9%", label: "Uptime" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-bold text-card">{stat.number}</span>
                  <span className="text-xs text-sage/60">{stat.label}</span>
                </div>
              ))} */}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs text-sage/50">Scroll to explore</span>
        <div className="h-10 w-6 rounded-full border-2 border-sage/30 p-1">
          <div className="h-2 w-1.5 rounded-full bg-sage/50 mx-auto animate-bounce" />
        </div>
      </div>
    </section>
  )
}
