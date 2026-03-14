'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const policies = [
  {
    id: 'gst',
    title: 'GST Clause',
    content: 'All fees charged by Ventura EduTech Pvt Ltd are exclusive of applicable taxes. Goods and Services Tax (GST) shall be levied as per prevailing Indian tax laws.'
  },
  {
    id: 'delivery',
    title: 'Delivery & Shipping Policy',
    content: `Ventura EduTech Pvt Ltd provides digital SaaS services only. No physical goods are shipped.
    
Platform access is delivered electronically via registered email.

Access is typically activated within 24–72 hours of payment confirmation.

Enterprise deployments follow mutually agreed implementation timelines.`
  },
  {
    id: 'terms',
    title: 'Terms & Conditions',
    content: `Users agree to use the platform solely for lawful educational purposes. Unauthorized resale, reverse engineering, or misuse is prohibited.

All intellectual property rights belong exclusively to Ventura EduTech Pvt Ltd. Services are governed by the laws of India.`
  },
  {
    id: 'privacy',
    title: 'Privacy & Data Protection',
    content: `We process institutional, user, and student data solely to provide educational services.

We comply with:
• Information Technology Act, 2000 & SPDI Rules (India)
• GDPR (where applicable)
• FERPA best practices for student education records

Student data is collected only via authorized educational institutions and is never sold or used for advertising.`
  },
  {
    id: 'refund',
    title: 'Refund & Cancellation Policy',
    content: `Subscriptions are prepaid and non-refundable except in cases of duplicate payments, incorrect charges, or verified service failures attributable to Ventura EduTech Pvt Ltd.

Approved refunds are processed within 7–14 business days.`
  },
  {
    id: 'payment',
    title: 'Payment Policy',
    content: `Payments are processed securely via authorized third-party payment gateways including Razorpay, Stripe, PayU, CCAvenue, and BillDesk.

Ventura EduTech Pvt Ltd does not store customer card or banking details.`
  }
]

export default function PoliciesPage() {
  const [expanded, setExpanded] = useState<string | null>('gst')

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header with Navigation */}
        <section className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Policies & Legal</h1>
                <p className="text-sm text-muted-foreground">Review our terms, privacy, and policies</p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-secondary to-background py-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,154,107,0.1),_transparent_70%)]" />
          
          <div className="relative mx-auto max-w-7xl px-6">
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
                <span className="text-balance">Policies & Legal</span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Comprehensive information about our terms, privacy, payment, and refund policies
              </p>
            </div>
          </div>
        </section>

        {/* Policies Section */}
        <section className="relative py-24 lg:py-32">
          <div className="mx-auto max-w-4xl px-6">
            <div className="space-y-4">
              {policies.map((policy) => (
                <div
                  key={policy.id}
                  className="overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/30"
                >
                  <button
                    onClick={() => setExpanded(expanded === policy.id ? null : policy.id)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-secondary/30 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-foreground">{policy.title}</h3>
                    <ChevronDown
                      className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
                        expanded === policy.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {expanded === policy.id && (
                    <div className="border-t border-border px-6 py-4 text-muted-foreground">
                      <p className="whitespace-pre-line leading-relaxed">{policy.content}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="mt-16 rounded-xl border border-border bg-secondary/30 p-8">
              <h3 className="mb-4 text-xl font-bold text-foreground">Need Help?</h3>
              <p className="mb-4 text-muted-foreground">
                For questions regarding these policies, contact us:
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <a href="mailto:privacy@venturaedutech.com" className="text-primary hover:underline">
                  privacy@venturaedutech.com
                </a>
                <a href="mailto:nexus@venturaedutech.com" className="text-primary hover:underline">
                  nexus@venturaedutech.com
                </a>
                <a href="tel:+919499935715" className="text-primary hover:underline">
                  +91 94999 35715
                </a>
              </div>
            </div>

            {/* Back to Home */}
            <div className="mt-12 text-center">
              <Link
                href="/"
                className="inline-block rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition-all hover:shadow-lg hover:-translate-y-1"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
