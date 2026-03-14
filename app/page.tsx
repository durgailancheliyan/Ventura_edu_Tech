import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustMarquee } from "@/components/trust-marquee"
import { AboutDetailed } from "@/components/about-detailed"
import { GuidingPrinciples } from "@/components/guiding-principles"
import { MarketOpportunity } from "@/components/market-opportunity"
import { SolutionOfferings } from "@/components/solution-offerings"
import { PlatformFeatures } from "@/components/platform-features"
import { BusinessModel } from "@/components/business-model"
import { Roadmap } from "@/components/roadmap"
import { Pricing } from "@/components/pricing"
import { CtaSection } from "@/components/cta-section"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustMarquee />
      <AboutDetailed />
      <GuidingPrinciples />
      <MarketOpportunity />
      <SolutionOfferings />
      <PlatformFeatures />
      <BusinessModel />
      <Roadmap />
      <Pricing />
      <CtaSection />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  )
}
