'use client'

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { CheckCircle2, Hammer, Rocket } from "lucide-react"

const phases = [
  {
    icon: CheckCircle2,
    status: 'COMPLETED',
    items: [
      'Core platform architecture',
      'Multi-tenant database & security foundation',
      'Student Information System (SIS)',
      'Admissions & Finance modules',
      'Infrastructure management module'
    ],
    color: 'bg-gold/10',
    borderColor: 'border-gold/30',
    iconColor: 'text-gold'
  },
  {
    icon: Hammer,
    status: 'IN DEVELOPMENT',
    items: [
      'Learning Management System & Examination Engine',
      'Portal refinement',
      'Advanced operational modules (assets, transport, hostel, visitors, placement, alumni)',
    ],
    color: 'bg-olive/10',
    borderColor: 'border-olive/30',
    iconColor: 'text-olive'
  },
  {
    icon: Rocket,
    status: 'NEXT MILESTONES',
    items: [
      'Scale LMS & exam engine',
      'Simulate 100K concurrent users',
      'Complete full module integration',
      'Accreditation & compliance framework',
      'Initial institutional rollout & international readiness'
    ],
    color: 'bg-sky/10',
    borderColor: 'border-sky/30',
    iconColor: 'text-sky'
  }
]

export function Roadmap() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    // <section id="roadmap" ref={ref} className="relative overflow-hidden bg-background py-24 lg:py-32">
    //   <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />
    //   <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-sage/5 blur-3xl" />

    //   <div className="relative mx-auto max-w-7xl px-6">
    //     <div className="mb-16 text-center">
    //       <span
    //         className={`mb-4 inline-block rounded-full bg-sage/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sage transition-all duration-700 ${
    //           isVisible ? "animate-fade-up" : "opacity-0"
    //         }`}
    //       >
    //         Product Development
    //       </span>
    //       <h2
    //         className={`text-4xl font-bold text-foreground sm:text-5xl transition-all duration-700 ${
    //           isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
    //         }`}
    //       >
    //         <span className="text-balance">Roadmap</span>
    //       </h2>
    //       <p
    //         className={`mx-auto mt-6 max-w-2xl text-lg text-muted-foreground transition-all duration-700 ${
    //           isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
    //         }`}
    //       >
    //         From foundation to scale: Our journey to global education excellence
    //       </p>
    //     </div>

    //     <div
    //       className={`grid gap-8 md:grid-cols-3 transition-all duration-700 ${
    //         isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
    //       }`}
    //     >
    //       {phases.map((phase, index) => {
    //         const Icon = phase.icon
    //         return (
    //           <div
    //             key={phase.status}
    //             className={`group rounded-2xl border p-8 transition-all duration-300 hover:shadow-lg hover:scale-105 ${phase.color} ${phase.borderColor} bg-card`}
    //           >
    //             <div className="flex items-center gap-3 mb-6">
    //               <Icon className={`h-8 w-8 ${phase.iconColor}`} />
    //               <h3 className="font-bold text-foreground text-lg">{phase.status}</h3>
    //             </div>
    //             <ul className="space-y-4">
    //               {phase.items.map((item, i) => (
    //                 <li key={i} className="flex gap-3">
    //                   <span className="text-xs font-bold mt-1 shrink-0">•</span>
    //                   <span className="text-sm leading-relaxed text-muted-foreground">
    //                     {item}
    //                   </span>
    //                 </li>
    //               ))}
    //             </ul>
    //           </div>
    //         )
    //       })}
    //     </div>

    //     {/* Timeline Visualization */}
    //     <div
    //       className={`mt-16 hidden md:block transition-all duration-700 ${
    //         isVisible ? "animate-fade-up animation-delay-800" : "opacity-0"
    //       }`}
    //     >
    //       <div className="relative">
    //         <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-gold via-olive to-sky" />
    //         <div className="grid grid-cols-3 gap-8">
    //           {phases.map((phase, index) => (
    //             <div key={phase.status} className="text-center">
    //               <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-card border-2 border-border">
    //                 <phase.icon className={`h-8 w-8 ${phase.iconColor}`} />
    //               </div>
    //               <p className="text-xs font-bold uppercase tracking-widest text-foreground">{phase.status}</p>
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <>
    </>
  )
}
