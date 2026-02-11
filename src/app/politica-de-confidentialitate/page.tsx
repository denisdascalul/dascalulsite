import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site.config";

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-padding">
        <div className="container-wide max-w-3xl space-y-4">
          <p className="badge">Politica de confidențialitate</p>
          <h1 className="text-3xl font-bold text-brand-900">Politica de confidențialitate</h1>
          <p className="text-sm text-brand-700">
            Acesta este un text placeholder. Detaliile complete privind prelucrarea datelor personale vor fi adăugate conform cerințelor legale aplicabile.
          </p>
          <p className="text-sm text-brand-700">
            Operator: {siteConfig.company.name}. Pentru solicitări privind datele personale ne poți contacta la {siteConfig.company.email}.
          </p>
        </div>
      </main>
    </>
  );
}
