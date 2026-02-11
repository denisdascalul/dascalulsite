import { siteConfig } from "@/config/site.config";

export function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-200 bg-white p-3 md:hidden">
      <a href={`tel:${siteConfig.company.phonePrimary}`} className="btn-primary w-full">
        Sună acum
      </a>
    </div>
  );
}
