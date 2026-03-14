'use client'

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function AboutDetailed() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="about-us" ref={ref} className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sage/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16">
          <div
            className={`mb-4 inline-flex items-center gap-2 transition-all duration-700 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-sage" />
              <div className="h-3 w-3 rounded-full bg-olive" />
              <div className="h-3 w-3 rounded-full bg-gold" />
              <div className="h-3 w-3 rounded-full bg-sky" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">About Us</span>
          </div>
          <h2
            className={`text-4xl font-bold text-foreground sm:text-5xl transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">Transforming Education Through Technology</span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] items-start">
          {/* Content */}
          <div className={`transition-all duration-700 ${isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"}`}>
            <p className="mb-6 text-lg leading-relaxed text-foreground">
              Founded in October 2025, Ventura EduTech is driven by professionals who have worked with educational institutions — managing operations, implementing ERP systems, and understanding everyday academic realities. Its strength lies in combining institutional insight with technology.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-foreground">
              The company is developing a performance-first, scalable global Education ERP for schools, colleges, universities, and online learning environments — a unified academic operating system that integrates teaching, administration, compliance, examinations, and communication into a single platform.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-12">
              {[
                { value: '2025', label: 'Established' },
                { value: '10', label: 'Members' },
                { value: '30+', label: 'Years of Collective Experience' }
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-olive mb-2">{stat.value}</div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div
            className={`relative rounded-2xl overflow-hidden transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
            }`}
          >
            <div className="relative h-96 bg-gradient-to-br from-sage/20 via-gold/10 to-sky/20 rounded-2xl border border-border p-8 flex flex-col justify-center">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-olive/20 flex items-center justify-center">
                    <div className="h-6 w-6 rounded-full bg-olive" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Vision</p>
                    <p className="text-xs text-muted-foreground max-w-xs">
                      To build the global operating system for education — a digital backbone that enables
institutions worldwide to operate seamlessly across learning, administration, assessment,
communication, and governance
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-gold/20 flex items-center justify-center">
                    <div className="h-6 w-6 rounded-full bg-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Mission</p>
                    <p className="text-xs text-muted-foreground max-w-xs">To unify academic operations on a secure, scalable platform designed for modern institutions,
supporting schools, colleges, universities, and digital learning ecosystems.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-sky/20 flex items-center justify-center">
                    <div className="h-6 w-6 rounded-full bg-sky" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Value</p>
                    <p className="text-xs text-muted-foreground max-w-xs">Clarity. Reliability. Institutional trust.
Technology shaped by deep understanding of educational institutions and the complexity of
academic operations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
