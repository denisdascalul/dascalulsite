import Link from "next/link";
import { siteConfig } from "@/config/site.config";

type SiteHeaderProps = {
  isHome?: boolean;
};

export function SiteHeader({ isHome = false }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="container-wide flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-sm font-bold text-brand-900 md:text-base">
          {siteConfig.company.name}
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {siteConfig.nav.map((item) => {
            const href = isHome ? item.href : `/${item.href}`;
            return (
              <Link key={item.label} href={href} className="text-brand-700 transition hover:text-brand-900">
                {item.label}
              </Link>
            );
          })}
          <Link href="/portofoliu" className="text-brand-700 transition hover:text-brand-900">
            Portofoliu
          </Link>
          <Link href="/servicii" className="text-brand-700 transition hover:text-brand-900">
            Servicii
          </Link>
          <Link href="/contact" className="text-brand-700 transition hover:text-brand-900">
            Contact
          </Link>
        </nav>

        <a href="#contact" className="btn-primary hidden md:inline-flex">
          Cere ofertă
        </a>
      </div>
    </header>
  );
}
