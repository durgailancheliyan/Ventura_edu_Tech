"use client"

import Image from "next/image"
import Link from "next/link"

const footerLinks = {
  // Products: [
    // { label: "Learning Management System", href: "#solutions" },
    // { label: "Student Information System", href: "#solutions" },
    // { label: "Online Assessments", href: "#solutions" },
    // { label: "Fee Management", href: "#solutions" },
    // { label: "Analytics & Reports", href: "#solutions" },
  // ],
  Company: [
    { label: "About Us", href: "#about-us" },
    { label: "Contact", href: "#contact" },
    // { label: "Pricing", href: "#pricing" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/policies#privacy" },
    { label: "Terms & Conditions", href: "/policies#terms" },
    { label: "Refund Policy", href: "/policies#refund" },
    { label: "GST Information", href: "/policies#gst" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-deep-green text-card">
      {/* Marquee */}
      <div className="overflow-hidden border-b border-card/10 py-4">
        <div className="animate-marquee flex whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mx-8 text-sm font-medium text-card/40">
              LMS / SIS / Attendance / Assessments / Fee Management / Communication / Mobile App / Analytics / Cloud Security / Custom Integrations
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                <Image
                  src="/images/logo.jpeg"
                  alt="Ventura EduTech Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-bold text-card">Ventura EduTech</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-card/50">
                  Pvt Ltd
                </p>
              </div>
            </div>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-card/60">
              Unified Edutech System - a cloud-based SaaS platform
              designed for Schools, Colleges, Universities, and Educational
              Institutions across India.
            </p>
            <div className="flex flex-col gap-2 text-sm text-card/50">
              <a href="mailto:nexus@venturaedutech.com" className="hover:text-gold transition-colors">
                nexus@venturaedutech.com
              </a>
              {/* <a href="mailto:privacy@venturaedutech.com" className="hover:text-gold transition-colors">
                privacy@venturaedutech.com
              </a> */}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold text-card">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-card/50 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-card/10 pt-8 sm:flex-row">
          <p className="text-xs text-card/40">
            2026 Ventura EduTech Pvt Ltd. All rights reserved. Jurisdiction: India
          </p>
          <div className="flex items-center gap-4">
            {["Razorpay", "Stripe", "PayU", "CCAvenue"].map((gateway) => (
              <span key={gateway} className="text-xs text-card/30">
                {gateway}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
