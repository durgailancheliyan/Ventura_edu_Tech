'use client'

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Eye, Target, Gem } from "lucide-react"

const principles = [
  {
    icon: Eye,
    title: 'VISION',
    description: 'To build the global operating system for education — a digital backbone that enables institutions worldwide to operate seamlessly across learning, administration, assessment, communication, and governance',
    color: 'bg-gold/10'
  },
  {
    icon: Target,
    title: 'MISSION',
    description: 'To unify academic operations on a secure, scalable platform designed for modern institutions, supporting schools, colleges, universities, and digital learning ecosystems.',
    color: 'bg-olive/10'
  },
  {
    icon: Gem,
    title: 'VALUE',
    description: 'Clarity. Reliability. Institutional trust.Technology shaped by deep understanding of educational institutions and the complexity of academic operations.',
    color: 'bg-sky/10'
  }
]

export function GuidingPrinciples() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="guiding-principles" ref={ref} className="relative overflow-hidden bg-secondary py-24 lg:py-32">
      <div className="absolute top-20 left-0 h-80 w-80 rounded-full bg-sage/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span
            className={`mb-4 inline-block rounded-full bg-olive/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-olive transition-all duration-700 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Our Foundation
          </span>
          <h2
            className={`text-4xl font-bold text-foreground sm:text-5xl transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">Guiding Principles</span>
          </h2>
        </div>

        <div
          className={`grid gap-8 md:grid-cols-3 transition-all duration-700 ${
            isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
          }`}
        >
          {principles.map((principle, index) => {
            const Icon = principle.icon
            return (
              <div
                key={principle.title}
                className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:shadow-lg hover:border-primary/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${principle.color} transition-all duration-300 group-hover:scale-110`}>
                  <Icon className="h-8 w-8 text-foreground" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-foreground">{principle.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {principle.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
