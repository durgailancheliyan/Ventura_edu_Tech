"use client"

import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Check, ArrowRight } from "lucide-react"

const plans = [
  {
    name: "Essential",
    description: "Core Academic & LMS Modules for small institutions",
    // monthlyPrice: "Contact Us",
    // yearlyPrice: "Contact Us",
    features: [
      "Learning Management System",
      "Student Information System",
      "Attendance Management",
      "Basic Reporting",
      "Email Support",
      "Up to 500 students",
    ],
    highlight: false,
    color: "sage",
  },
  {
    name: "Professional ⭐ Most Popular",
    description: "Academic + Communication + Reporting for growing institutions",
    // monthlyPrice: "Contact Us",
    // yearlyPrice: "Contact Us",
    features: [
      "Everything in Essential Plan",
      "Parent-Teacher Communication",
      "Fee Management & Billing",
      "Advanced Analytics",
      "Mobile App Access",
      "Priority Support",
      "Up to 5,000 students",
    ],
    highlight: true,
    color: "olive",
  },
  {
    name: "Institutional",
    description: "Full Suite + Custom Integrations for large institutions",
    // monthlyPrice: "Custom",
    // yearlyPrice: "Custom",
    features: [
      "Everything in Professional plan",
      "Online Assessments & Exams",
      "Custom Enterprise Integrations",
      "Dedicated Account Manager",
      "Cloud Hosting & Security",
      "Custom API Access",
      "SLA Guaranteed Uptime",
      "Unlimited students",
    ],
    highlight: false,
    color: "gold",
  },
]

export function Pricing() {
  const { ref, isVisible } = useScrollAnimation()
  const [isYearly, setIsYearly] = useState(true)

  return (
    <section id="pricing" className="relative overflow-hidden bg-secondary py-24 lg:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-olive/5 blur-3xl" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          {/* <span
            className={`mb-4 inline-block rounded-full bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-deep-green transition-all duration-700 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Plans
          </span> */}
          <h2
            className={`mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">Flexible Plans for Every Institution</span>
          </h2>
          <p
            className={`mx-auto mb-8 max-w-2xl text-lg text-muted-foreground transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
            }`}
          >
            Subscription-based pricing that scales with your needs. All prices are exclusive of applicable GST.
          </p>

          {/* Toggle */}
          <div
            className={`inline-flex items-center gap-3 rounded-full bg-card border border-border p-1.5 transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
            }`}
          >
            <button
              onClick={() => setIsYearly(false)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                !isYearly ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                isYearly ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              Annual
              {/* <span className="ml-1.5 text-xs opacity-80">Save 20%</span> */}
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${
                plan.highlight
                  ? "border-primary bg-card shadow-lg shadow-primary/10 scale-[1.02]"
                  : "border-border bg-card"
              } ${isVisible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${(i + 3) * 200}ms` }}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}

              <h3 className="mb-2 text-xl font-bold text-foreground">{plan.name}</h3>
              <p className="mb-6 text-sm text-muted-foreground">{plan.description}</p>

              <div className="mb-8">
                {/* <span className="text-3xl font-bold text-foreground">
                  {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span> */}
                {/* {plan.name !== "Enterprise" && (
                  <span className="ml-1 text-sm text-muted-foreground">
                    /{isYearly ? "year" : "month"}
                  </span>
                )} */}
              </div>

              <ul className="mb-8 flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/25"
                    : "border border-border bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
                }`}
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        <p
          className={`mt-8 text-center text-sm text-muted-foreground transition-all duration-700 ${
            isVisible ? "animate-fade-up animation-delay-800" : "opacity-0"
          }`}
        >
          Custom quotations are provided upon institutional assessment. All prices are exclusive of applicable taxes unless stated otherwise.
        </p>
      </div>
    </section>
  )
}
