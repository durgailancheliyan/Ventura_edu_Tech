'use client'

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { AlertCircle, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react"

const challenges = [
  {
    icon: AlertCircle,
    title: 'FRAGMENTED DIGITAL INFRASTRUCTURE',
    description: 'Institutions currently rely on multiple disconnected software modules, creating operational silos and inefficiency.',
    bgColor: 'bg-gold/10',
    borderColor: 'border-gold/20'
  },
  {
    icon: TrendingDown,
    title: 'LACK OF REAL-TIME ACADEMIC DATA',
    description: 'Data migration across systems is not real-time, limiting decision-making, reporting accuracy, and transparency.',
    bgColor: 'bg-sky/10',
    borderColor: 'border-sky/20'
  },
  {
    icon: AlertTriangle,
    title: 'SCALABILITY CONSTRAINTS',
    description: 'Existing platforms struggle to support growing institutions, multi-campus operations, and large student volumes.',
    bgColor: 'bg-sage/10',
    borderColor: 'border-sage/20'
  },
  {
    icon: CheckCircle,
    title: 'COMPLIANCE & AUDIT CHALLENGES',
    description: 'Limited audit trails and poor alignment with evolving regulatory requirements increase administrative burden and risk.',
    bgColor: 'bg-olive/10',
    borderColor: 'border-olive/20'
  }
]

export function MarketOpportunity() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    // <section id="market-opportunity" ref={ref} className="relative overflow-hidden bg-background py-24 lg:py-32">
    //   <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-olive/5 blur-3xl" />
    //   <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-sky/5 blur-3xl" />

    //   <div className="relative mx-auto max-w-7xl px-6">
    //     <div className="mb-16 text-center">
    //       <span
    //         className={`mb-4 inline-block rounded-full bg-sky/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky transition-all duration-700 ${
    //           isVisible ? "animate-fade-up" : "opacity-0"
    //         }`}
    //       >
    //         Market Challenges
    //       </span>
    //       <h2
    //         className={`text-4xl font-bold text-foreground sm:text-5xl transition-all duration-700 ${
    //           isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
    //         }`}
    //       >
    //         <span className="text-balance">Market Opportunity</span>
    //       </h2>
    //       <p
    //         className={`mx-auto mt-6 max-w-2xl text-lg text-muted-foreground transition-all duration-700 ${
    //           isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
    //         }`}
    //       >
    //         Educational institutions face persistent challenges that Ventura EduTech solves
    //       </p>
    //     </div>

    //     <div
    //       className={`grid gap-6 md:grid-cols-2 lg:grid-cols-2 transition-all duration-700 ${
    //         isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
    //       }`}
    //     >
    //       {challenges.map((challenge, index) => {
    //         const Icon = challenge.icon
    //         return (
    //           <div
    //             key={challenge.title}
    //             className={`rounded-2xl border p-8 transition-all duration-300 hover:shadow-lg hover:scale-105 ${challenge.bgColor} ${challenge.borderColor}`}
    //           >
    //             <div className="flex gap-6">
    //               <div className="shrink-0">
    //                 <Icon className="h-8 w-8 text-foreground" />
    //               </div>
    //               <div>
    //                 <h3 className="mb-3 font-bold text-foreground text-lg">{challenge.title}</h3>
    //                 <p className="text-base leading-relaxed text-muted-foreground">
    //                   {challenge.description}
    //                 </p>
    //               </div>
    //             </div>
    //           </div>
    //         )
    //       })}
    //     </div>
    //   </div>
    // </section>
    <>
    </>
  )
}
