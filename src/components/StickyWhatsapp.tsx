import { siteConfig } from "@/config/site.config";

export function StickyWhatsapp() {
  return (
    <a
      href={siteConfig.company.whatsappLink}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-20 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-lg font-bold text-white shadow-xl transition hover:scale-105 md:bottom-6"
      aria-label="Deschide WhatsApp"
    >
      WA
    </a>
  );
}
