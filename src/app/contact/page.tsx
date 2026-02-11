import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.company.name}`,
  description: "Contactează Dascălul Select Construct S.R.L. pentru cereri de ofertă și evaluare lucrări."
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-padding">
        <div className="container-wide space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="badge">Contact</p>
            <h1 className="text-3xl font-bold text-brand-900">Solicită ofertă</h1>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              <article className="card space-y-3 text-sm text-brand-700">
                <p className="text-base font-semibold text-brand-900">{siteConfig.company.name}</p>
                <p>Zona: {siteConfig.company.area}</p>
                <p>
                  Telefon 1: <a href={`tel:${siteConfig.company.phonePrimary}`} className="font-semibold text-brand-900">{siteConfig.company.phonePrimary}</a>
                </p>
                <p>
                  Telefon 2: <a href={`tel:${siteConfig.company.phoneSecondary}`} className="font-semibold text-brand-900">{siteConfig.company.phoneSecondary}</a>
                </p>
                <p>
                  Email: <a href={`mailto:${siteConfig.company.email}`} className="font-semibold text-brand-900">{siteConfig.company.email}</a>
                </p>
                <a href={siteConfig.company.whatsappLink} target="_blank" rel="noreferrer" className="btn-secondary w-full">
                  Scrie pe WhatsApp
                </a>
              </article>

              <article className="card space-y-2 text-sm text-brand-700">
                <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Program</p>
                {siteConfig.company.program.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </article>

              <article className="card overflow-hidden p-0">
                <iframe
                  title="Hartă zonă de lucru"
                  src="https://www.google.com/maps?q=Targu%20Mures&output=embed"
                  className="h-80 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </article>
            </div>

            <ContactForm />
          </div>
        </div>
      </main>
    </>
  );
}
