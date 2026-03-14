"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Shield, Lock, Server, FileCheck, Globe, CreditCard } from "lucide-react"

const items = [
  // { icon: Shield, label: "IT Act 2000 Compliant" },
  // { icon: Globe, label: "GDPR Ready" },
  // { icon: FileCheck, label: "FERPA Best Practices" },
  // { icon: Lock, label: "SSL Encryption" },
  { icon: Server, label: "99.9% Uptime SLA" },
  { icon: CreditCard, label: "Secure Payment Gateways" },
]

export function TrustMarquee() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="overflow-hidden border-y border-border bg-card py-6">
      <div ref={ref}>
        <div
          className={`flex transition-all duration-700 ${
            isVisible ? "animate-marquee" : "opacity-0"
          }`}
          style={{ width: "200%" }}
        >
          {[...items, ...items].map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={`${item.label}-${i}`}
                className="flex shrink-0 items-center gap-2 px-8"
              >
                <Icon className="h-4 w-4 text-primary" />
                <span className="whitespace-nowrap text-sm font-medium text-muted-foreground">
                  {item.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
