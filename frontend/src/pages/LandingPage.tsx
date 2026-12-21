import { MarketingShell } from "@/templates/MarketingShell";
import { HeroSection } from "@/organisms/HeroSection";
import { HowItWorksSection } from "@/organisms/HowItWorksSection";
import { PositionsSection } from "@/organisms/PositionsSection";
import { PricesSection } from "@/organisms/PricesSection";
import { SiteFooter } from "@/organisms/SiteFooter";
import { SiteHeader } from "@/organisms/SiteHeader";
import { SurfacesSection } from "@/organisms/SurfacesSection";
import { WaitlistSection } from "@/organisms/WaitlistSection";

export function LandingPage() {
  return (
    <MarketingShell header={<SiteHeader />} footer={<SiteFooter />}>
      <HeroSection />
      <HowItWorksSection />
      <SurfacesSection />
      <PositionsSection />
      <PricesSection />
      <WaitlistSection />
    </MarketingShell>
  );
}
