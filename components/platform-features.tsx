'use client'

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Monitor, Shield, Cloud } from "lucide-react"

export function PlatformFeatures() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    // <section id="features" ref={ref} className="relative overflow-hidden bg-secondary py-24 lg:py-32">
    //   <div className="absolute top-20 right-20 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />
    //   <div className="absolute bottom-20 left-20 h-96 w-96 rounded-full bg-sage/5 blur-3xl" />

    //   <div className="relative mx-auto max-w-7xl px-6">
    //     <div className="mb-16 text-center">
    //       <span
    //         className={`mb-4 inline-block rounded-full bg-sky/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky transition-all duration-700 ${
    //           isVisible ? "animate-fade-up" : "opacity-0"
    //         }`}
    //       >
    //         Technical Excellence
    //       </span>
    //       <h2
    //         className={`text-4xl font-bold text-foreground sm:text-5xl transition-all duration-700 ${
    //           isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
    //         }`}
    //       >
    //         <span className="text-balance">Platform Features</span>
    //       </h2>
    //     </div>

    //     {/* System Vision & Technology */}
    //     <div
    //       className={`grid gap-8 lg:grid-cols-2 mb-12 transition-all duration-700 ${
    //         isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
    //       }`}
    //     >
    //       <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
    //         <div className="flex items-start gap-4 mb-6">
    //           <Monitor className="h-8 w-8 text-olive shrink-0 mt-1" />
    //           <h3 className="text-xl font-bold text-foreground">SYSTEM VISION</h3>
    //         </div>
    //         <p className="mb-6 text-muted-foreground leading-relaxed">
    //           The platform is designed as a global-ready academic infrastructure with a strong focus on security and high concurrency.
    //         </p>
    //         <div className="space-y-4">
    //           {[
    //             'Multi-tenant institutional isolation',
    //             'Cloud-native scalability',
    //             'High-concurrency distributed examination engine',
    //             'Region-adaptive workflows for compliance',
    //             'Audit-ready enterprise architecture'
    //           ].map((item) => (
    //             <div key={item} className="flex items-start gap-3">
    //               <span className="h-2 w-2 rounded-full bg-olive mt-2 shrink-0" />
    //               <span className="text-sm text-muted-foreground">{item}</span>
    //             </div>
    //           ))}
    //         </div>
    //       </div>

    //       <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
    //         <div className="flex items-start gap-4 mb-6">
    //           <Cloud className="h-8 w-8 text-sky shrink-0 mt-1" />
    //           <h3 className="text-xl font-bold text-foreground">TECHNOLOGY FOUNDATION</h3>
    //         </div>
    //         <p className="mb-6 text-muted-foreground leading-relaxed">
    //           The platform uses a modern performance-oriented technology stack
    //         </p>
    //         <div className="space-y-4">
    //           {[
    //             'Backend: Rust ecosystem (Axum framework)',
    //             'Database: PostgreSQL multi-tenant partitioned architecture',
    //             'Frontend: React JS (Redux)',
    //             'Architecture: Micro-modular monolith evolving into micro services',
    //             'Cloud: Kubernetes-based deployment'
    //           ].map((item) => (
    //             <div key={item} className="flex items-start gap-3">
    //               <span className="h-2 w-2 rounded-full bg-sky mt-2 shrink-0" />
    //               <span className="text-sm text-muted-foreground">{item}</span>
    //             </div>
    //           ))}
    //         </div>
    //         <p className="mt-6 text-xs text-muted-foreground">
    //           This architecture prioritizes reliability and speed rather than traditional monolithic ERP performance.
    //         </p>
    //       </div>
    //     </div>

    //     {/* Security & Reliability */}
    //     <div
    //       className={`grid gap-8 lg:grid-cols-2 transition-all duration-700 ${
    //         isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
    //       }`}
    //     >
    //       <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
    //         <div className="flex items-start gap-4 mb-6">
    //           <Shield className="h-8 w-8 text-gold shrink-0 mt-1" />
    //           <h3 className="text-xl font-bold text-foreground">SECURITY ARCHITECTURE</h3>
    //         </div>
    //         <p className="mb-6 text-muted-foreground leading-relaxed">
    //           The platform follows enterprise-grade security standards:
    //         </p>
    //         <div className="space-y-3">
    //           {[
    //             'Multi-factor authentication',
    //             'Role-based and policy-based access control',
    //             'Encryption in transit and at rest',
    //             'Complete audit trails',
    //             'Tenant-level data isolation'
    //           ].map((item) => (
    //             <div key={item} className="flex items-start gap-3">
    //               <span className="h-2 w-2 rounded-full bg-gold mt-2 shrink-0" />
    //               <span className="text-sm text-muted-foreground">{item}</span>
    //             </div>
    //           ))}
    //         </div>
    //         <p className="mt-6 text-xs font-medium text-foreground italic">
    //           Security is built into the architecture rather than added later.
    //         </p>
    //       </div>

    //       <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
    //         <div className="flex items-start gap-4 mb-6">
    //           <Cloud className="h-8 w-8 text-sage shrink-0 mt-1" />
    //           <h3 className="text-xl font-bold text-foreground">MULTI-TENANCY & RELIABILITY</h3>
    //         </div>
    //         <div className="space-y-4">
    //           {[
    //             { title: 'Unified Platform', desc: 'Supports multiple institutions on a single secure platform' },
    //             { title: 'Data Isolation', desc: 'Complete data isolation between tenants' },
    //             { title: 'Scalability', desc: 'Horizontally scalable architecture for high user concurrency' },
    //             { title: 'Auto-Scaling', desc: 'Kubernetes-based auto-scaling and self-healing infrastructure' },
    //             { title: 'Fault Tolerance', desc: 'Automatic failover mechanisms for uninterrupted operations' },
    //             { title: 'Peak Operations', desc: 'Designed for uninterrupted academic operations, even during peak examinations' }
    //           ].map((item) => (
    //             <div key={item.title} className="pb-4 border-b border-border last:border-0">
    //               <p className="text-sm font-semibold text-foreground mb-1">{item.title}</p>
    //               <p className="text-xs text-muted-foreground">{item.desc}</p>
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
