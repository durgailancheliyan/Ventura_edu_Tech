"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useCounter } from "@/hooks/use-counter"

const stats = [
  { value: 500, suffix: "+", label: "Institutions Served", description: "Schools, colleges & universities" },
  { value: 1, suffix: "M+", label: "Students Empowered", description: "Across India and beyond" },
  { value: 99, suffix: ".9%", label: "Platform Uptime", description: "Enterprise-grade reliability" },
  { value: 50, suffix: "+", label: "Integrations", description: "Seamless third-party connections" },
]

function StatCard({ stat, isVisible, index }: { stat: typeof stats[0]; isVisible: boolean; index: number }) {
  const count = useCounter(stat.value, 2000, 0, isVisible)

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-8 text-center transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:border-primary/30 ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 200}ms` }}
    >
      <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/[0.03]" />
      <div className="relative">
        <p className="mb-1 text-4xl font-bold text-primary lg:text-5xl">
          {count}{stat.suffix}
        </p>
        <p className="mb-1 text-base font-semibold text-foreground">{stat.label}</p>
        <p className="text-sm text-muted-foreground">{stat.description}</p>
      </div>
    </div>
  )
}

export function Stats() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,207,160,0.1),_transparent_70%)]" />
      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span
            className={`mb-4 inline-block rounded-full bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-deep-green transition-all duration-700 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Our Impact
          </span>
          <h2
            className={`text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">Numbers That Speak for Themselves</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} isVisible={isVisible} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
