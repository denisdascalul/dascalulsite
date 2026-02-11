import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: `Servicii | ${siteConfig.company.name}`,
  description: "Servicii de construcții: pavaj, tencuieli, zidării, amenajări interioare, instalații electrice, demolări, amenajări curți."
};

export default function ServiciiPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-padding">
        <div className="container-wide space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="badge">Servicii</p>
            <h1 className="text-3xl font-bold text-brand-900">Lucrări executate profesionist, etapizat</h1>
            <p className="text-sm text-brand-700">
              Mai jos găsești serviciile principale și detalii despre ce include fiecare intervenție.
            </p>
          </div>

          <nav className="flex flex-wrap gap-3">
            {siteConfig.services.map((service) => (
              <a key={service.id} href={`#${service.id}`} className="badge">
                {service.name}
              </a>
            ))}
          </nav>

          <div className="grid gap-6 md:grid-cols-2">
            {siteConfig.services.map((service) => (
              <article key={service.id} id={service.id} className="card">
                <h2 className="text-xl font-semibold text-brand-900">{service.name}</h2>
                <p className="mt-3 text-sm text-brand-700">{service.shortDescription}</p>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-700">Ce include</h3>
                  <ul className="mt-2 space-y-2 text-sm text-brand-700">
                    {service.includes.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-700">Cum lucrăm</h3>
                  <ul className="mt-2 space-y-2 text-sm text-brand-700">
                    {service.process.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">
                    Cere ofertă
                  </Link>
                  <a href={`tel:${siteConfig.company.phonePrimary}`} className="btn-secondary">
                    Sună acum
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
