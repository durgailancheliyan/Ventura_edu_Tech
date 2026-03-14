"use client"

import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Mail, Shield, MapPin, Send, CheckCircle } from "lucide-react"

export function Contact() {
  const { ref, isVisible } = useScrollAnimation()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-sky/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-gold/5 blur-3xl" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span
            className={`mb-4 inline-block rounded-full bg-sky/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-deep-green transition-all duration-700 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Contact Us
          </span>
          <h2
            className={`mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">{"Let's Transform Your Institution"}</span>
          </h2>
          <p
            className={`mx-auto max-w-2xl text-lg text-muted-foreground transition-all duration-700 ${
              isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
            }`}
          >
            Ready to digitize your educational ecosystem? Get in touch for a personalized demo and custom quotation.
          </p>
        </div>

        <div
          className={`grid gap-12 lg:grid-cols-[1fr_1.2fr] transition-all duration-700 ${
            isVisible ? "animate-fade-up animation-delay-800" : "opacity-0"
          }`}
        >
          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <div className="rounded-2xl border border-border bg-card p-8">
              <h3 className="mb-6 text-lg font-semibold text-foreground">Get in Touch</h3>
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-olive/10">
                    <Mail className="h-5 w-5 text-olive" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Support</p>
                    <a href="mailto:nexus@venturaedutech.com" className="text-sm text-primary hover:underline">
                      nexus@venturaedutech.com
                    </a>
                  </div>
                </div>
                {/* <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky/15">
                    <Shield className="h-5 w-5 text-deep-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Privacy & Data</p>
                    <a href="mailto:privacy@venturaedutech.com" className="text-sm text-primary hover:underline">
                      privacy@venturaedutech.com
                    </a>
                  </div>
                </div> */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10">
                    <MapPin className="h-5 w-5 text-deep-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Jurisdiction</p>
                    <p className="text-sm text-muted-foreground">India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Compliance & Security</h3>
              <div className="flex flex-wrap gap-3">
                {[ "SSL Encrypted", "Razorpay", "Stripe"].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center animate-scale-in">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Message Sent!</h3>
                <p className="text-sm text-muted-foreground">{"We'll get back to you within 24 hours."}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="mb-2 text-lg font-semibold text-foreground">Request a Demo</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="you@institution.edu"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="institution" className="text-sm font-medium text-foreground">
                    Institution Name
                  </label>
                  <input
                    type="text"
                    id="institution"
                    required
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    placeholder="Your school, college, or university"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="plan" className="text-sm font-medium text-foreground">
                    Interested Plan
                  </label>
                  <select
                    id="plan"
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  >
                    <option value="">Select a plan</option>
                    <option value="basic">Essential Plan</option>
                    <option value="standard">Professional Plan</option>
                    <option value="enterprise">Institutional Plan</option>
                    <option value="custom">Custom Solution</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    placeholder="Tell us about your institution and requirements..."
                  />
                </div>
                <button
                  type="submit"
                  className="group mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                >
                  Send Message
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
