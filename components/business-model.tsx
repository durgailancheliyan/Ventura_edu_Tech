'use client'

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { CreditCard, Puzzle, Cog } from "lucide-react"

const modelItems = [
  {
    icon: CreditCard,
    title: 'SUBSCRIPTION LICENSING',
    description: 'Recurring access to the platform based on institution size, users, and operational scale',
    color: 'bg-gold/10',
    textColor: 'text-gold'
  },
  {
    icon: Puzzle,
    title: 'MODULAR ADD-ONS',
    description: 'Optional modules that institutions can activate as their needs grow',
    color: 'bg-olive/10',
    textColor: 'text-olive'
  },
  {
    icon: Cog,
    title: 'SYSTEM INTEGRATION PACKAGES',
    description: 'Extending and connecting Ventura modules into an institution\'s existing digital ecosystem and workflows',
    color: 'bg-sky/10',
    textColor: 'text-sky'
  }
]

export function BusinessModel() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    // <section id="business-model" ref={ref} className="relative overflow-hidden bg-background py-24 lg:py-32">
    //   <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-sage/5 blur-3xl" />
    //   <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />

    //   <div className="relative mx-auto max-w-7xl px-6">
    //     <div className="mb-16 text-center">
    //       <span
    //         className={`mb-4 inline-block rounded-full bg-sky/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky transition-all duration-700 ${
    //           isVisible ? "animate-fade-up" : "opacity-0"
    //         }`}
    //       >
    //         Revenue Streams
    //       </span>
    //       <h2
    //         className={`text-4xl font-bold text-foreground sm:text-5xl transition-all duration-700 ${
    //           isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
    //         }`}
    //       >
    //         <span className="text-balance">Business Model</span>
    //       </h2>
    //     </div>

    //     <div
    //       className={`grid gap-8 md:grid-cols-3 transition-all duration-700 ${
    //         isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
    //       }`}
    //     >
    //       {modelItems.map((item, index) => {
    //         const Icon = item.icon
    //         return (
    //           <div
    //             key={item.title}
    //             className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:shadow-lg hover:border-primary/50"
    //           >
    //             <div className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${item.color}`}>
    //               <Icon className={`h-8 w-8 ${item.textColor}`} />
    //             </div>
    //             <h3 className="mb-3 text-lg font-bold text-foreground">{item.title}</h3>
    //             <p className="text-base leading-relaxed text-muted-foreground">
    //               {item.description}
    //             </p>
    //           </div>
    //         )
    //       })}
    //     </div>

    //     {/* Visual Breakdown */}
    //     <div
    //       className={`mt-16 grid gap-6 md:grid-cols-3 transition-all duration-700 ${
    //         isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
    //       }`}
    //     >
    //       {[
    //         {
    //           title: 'Subscription',
    //           items: ['School', 'College', 'University', 'Online Platform'],
    //           color: 'bg-gold/5 border-gold/20'
    //         },
    //         {
    //           title: 'Add-ons',
    //           items: ['Advanced Analytics', 'Custom Workflows', 'Premium Support', 'API Access'],
    //           color: 'bg-olive/5 border-olive/20'
    //         },
    //         {
    //           title: 'Integration',
    //           items: ['API Connectors', 'Data Migration', 'Custom Development', 'Training Services'],
    //           color: 'bg-sky/5 border-sky/20'
    //         }
    //       ].map((section) => (
    //         <div key={section.title} className={`rounded-xl border p-6 ${section.color}`}>
    //           <h4 className="font-bold text-foreground mb-4">{section.title}</h4>
    //           <ul className="space-y-2">
    //             {section.items.map((item) => (
    //               <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
    //                 <span className="h-1 w-1 rounded-full bg-foreground" />
    //                 {item}
    //               </li>
    //             ))}
    //           </ul>
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </section>
    <></>
  )
}
