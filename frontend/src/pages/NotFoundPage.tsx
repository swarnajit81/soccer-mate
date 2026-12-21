import { ButtonLink } from "@/atoms/ButtonLink";
import { Eyebrow } from "@/atoms/Eyebrow";
import { MarketingShell } from "@/templates/MarketingShell";
import { SiteFooter } from "@/organisms/SiteFooter";
import { SiteHeader } from "@/organisms/SiteHeader";
import { ROUTE_PATHS } from "@/constants/routes";

export function NotFoundPage() {
  return (
    <MarketingShell header={<SiteHeader />} footer={<SiteFooter />}>
      <div className="mx-auto max-w-xl px-5 py-28 text-center">
        <Eyebrow tone="pitch">Page not found</Eyebrow>
        <h1 className="font-condensed mt-3 text-6xl font-black uppercase">Offside.</h1>
        <p className="text-ink-soft mt-3">This page doesn&rsquo;t exist. Head back to the start.</p>
        <ButtonLink href={ROUTE_PATHS.landing} variant="dark" size="lg" className="mt-8">
          Back to home
        </ButtonLink>
      </div>
    </MarketingShell>
  );
}
