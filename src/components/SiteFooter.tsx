import Link from "next/link";
import { siteConfig } from "@/config/site.config";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-200 bg-white">
      <div className="container-wide grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-brand-900">{siteConfig.company.name}</p>
          <p className="mt-3 text-sm text-brand-700">Zona: {siteConfig.company.area}</p>
          <p className="mt-2 text-sm text-brand-700">Email: {siteConfig.company.email}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-brand-900">Contact rapid</p>
          <ul className="mt-3 space-y-2 text-sm text-brand-700">
            <li>
              <a href={`tel:${siteConfig.company.phonePrimary}`} className="hover:text-brand-900">
                {siteConfig.company.phonePrimary}
              </a>
            </li>
            <li>
              <a href={`tel:${siteConfig.company.phoneSecondary}`} className="hover:text-brand-900">
                {siteConfig.company.phoneSecondary}
              </a>
            </li>
            <li>
              <a href={siteConfig.company.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-brand-900">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-brand-900">Linkuri</p>
          <ul className="mt-3 space-y-2 text-sm text-brand-700">
            <li>
              <Link href="/servicii" className="hover:text-brand-900">
                Servicii
              </Link>
            </li>
            <li>
              <Link href="/portofoliu" className="hover:text-brand-900">
                Portofoliu
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-900">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/politica-de-confidentialitate" className="hover:text-brand-900">
                Politica de confidențialitate
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
