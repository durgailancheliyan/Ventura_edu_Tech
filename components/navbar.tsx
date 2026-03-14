"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "About Us", href: "#about-us" },
  { label: "Guiding Principles", href: "#guiding-principles" },
  // { label: "Market Opportunity", href: "#market-opportunity" },
  { label: "Solutions", href: "#solutions" },
  // { label: "Features", href: "#features" },
  // { label: "Business Model", href: "#business-model" },
  // { label: "Roadmap", href: "#roadmap" },
  // { label: "Pricing", href: "#pricing" },
  // { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-card/90 backdrop-blur-xl shadow-lg border-b border-border"
          : "bg-transparent"
      }`}
    >

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative h-12 w-12 overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-105 shadow-md">
            <Image
              src="/images/logo.jpeg"
              alt="Ventura EduTech Logo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className={`text-xl font-bold leading-tight transition-colors duration-300 whitespace-nowrap ${isScrolled ? "text-foreground" : "text-card"}`}>
              Ventura EduTech
            </span>
            <span className={`text-[11px] uppercase tracking-widest transition-colors duration-300 whitespace-nowrap ${isScrolled ? "text-muted-foreground" : "text-card/80"}`}>
              Unified Edtech System
            </span>
            {/* <span className={`text-[9px] font-medium tracking-wide transition-colors duration-300 whitespace-nowrap ${isScrolled ? "text-muted-foreground/70" : "text-card/70"}`}>
              Cloud-Based SaaS Platform
            </span> */}
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex overflow-x-auto">
          {navLinks.slice(0, 7).map((link) => {
            const href = pathname === "/" ? link.href : `/${link.href}`
            return (
              <a
                key={link.label}
                href={href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-all duration-300 hover:bg-primary/10 ${
                  isScrolled ? "text-foreground" : "text-card"
                }`}
              >
                {link.label}
              </a>
            )
          })}
          <a
            href={pathname === "/" ? "#pricing" : "/#pricing"}
            className="ml-4 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
          >
            Plans
          </a>
          <a
            href={pathname === "/" ? "#contact" : "/#contact"}
            className="ml-2 rounded-lg bg-secondary px-5 py-2.5 text-xs font-semibold text-secondary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-secondary/25 hover:-translate-y-0.5"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`rounded-lg p-2 transition-colors md:hidden ${
            isScrolled ? "text-foreground" : "text-card"
          }`}
          aria-label="Toggle mobile menu"
        >
          {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out md:hidden ${
          isMobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border bg-card/95 backdrop-blur-xl px-6 pb-6 pt-4 max-h-96 overflow-y-auto">
          {navLinks.map((link) => {
            const href = pathname === "/" ? link.href : `/${link.href}`
            return (
              <a
                key={link.label}
                href={href}
                onClick={() => setIsMobileOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {link.label}
              </a>
            )
          })}
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={pathname === "/" ? "#pricing" : "/#pricing"}
              onClick={() => setIsMobileOpen(false)}
              className="block rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              View Pricing
            </a>
            <a
              href={pathname === "/" ? "#contact" : "/#contact"}
              onClick={() => setIsMobileOpen(false)}
              className="block rounded-lg bg-secondary px-5 py-3 text-center text-sm font-semibold text-secondary-foreground"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
