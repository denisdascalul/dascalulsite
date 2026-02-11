import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: `Portofoliu | ${siteConfig.company.name}`,
  description: "Portofoliu lucrări de zidării, tencuieli, amenajări curți, compartimentări și lucrări industriale."
};

export default function PortofoliuPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-padding">
        <div className="container-wide space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="badge">Portofoliu</p>
            <h1 className="text-3xl font-bold text-brand-900">Proiecte realizate</h1>
            <p className="text-sm text-brand-700">
              Selectează categoria dorită pentru a vedea lucrări similare cu proiectul tău.
            </p>
          </div>
          <PortfolioGrid />
        </div>
      </main>
    </>
  );
}
