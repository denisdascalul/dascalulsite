import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site.config";

export default function HomePage() {
  return (
    <>
      <SiteHeader isHome />
      <main>
        <section className="relative overflow-hidden border-b border-brand-100 bg-brand-900 text-white">
          <div className="absolute inset-0">
            <Image
              src={siteConfig.hero.image}
              alt="Echipă de construcții pe șantier"
              fill
              priority
              className="object-cover opacity-25"
            />
          </div>
          <div className="container-wide relative section-padding">
            <div className="max-w-3xl space-y-6">
              <p className="badge border-white/30 bg-white/10 text-white">{siteConfig.company.area}</p>
              <h1 className="text-3xl font-bold leading-tight md:text-5xl">{siteConfig.hero.title}</h1>
              <p className="max-w-2xl text-base text-brand-100 md:text-lg">{siteConfig.hero.subtitle}</p>
              <div className="flex flex-wrap gap-4">
                <a href={`tel:${siteConfig.company.phonePrimary}`} className="btn-primary bg-accent hover:bg-[#8f5b27]">
                  Sună acum
                </a>
                <a href="#contact" className="btn-secondary border-white/40 bg-white/10 text-white hover:bg-white/20">
                  Cere ofertă
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="servicii" className="section-padding">
          <div className="container-wide space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="badge">Servicii</p>
              <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Lucrări complete pentru proiecte rezidențiale și comerciale</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {siteConfig.services.map((service) => (
                <article key={service.id} className="card">
                  <h3 className="text-lg font-semibold text-brand-900">{service.name}</h3>
                  <p className="mt-3 text-sm text-brand-700">{service.shortDescription}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="portofoliu" className="section-padding bg-white">
          <div className="container-wide space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-3">
                <p className="badge">Portofoliu</p>
                <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Proiecte recente</h2>
              </div>
              <Link href="/portofoliu" className="btn-secondary">
                Vezi toate proiectele
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {siteConfig.portfolioProjects.slice(0, 6).map((project) => (
                <article key={project.id} className="card p-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={420}
                    height={280}
                    className="h-44 w-full rounded-t-2xl object-cover"
                    loading="lazy"
                  />
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-brand-900">{project.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="de-ce-noi" className="section-padding">
          <div className="container-wide space-y-8">
            <div className="space-y-3">
              <p className="badge">De ce noi</p>
              <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Un partener de încredere pentru lucrări executate corect</h2>
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {siteConfig.whyUs.map((item) => (
                <li key={item} className="card py-4 text-sm font-medium text-brand-800">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="proces" className="section-padding bg-white">
          <div className="container-wide space-y-8">
            <div className="space-y-3">
              <p className="badge">Proces</p>
              <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Cum lucrăm</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
              {siteConfig.processSteps.map((step, index) => (
                <article key={step} className="card">
                  <p className="text-xs font-semibold uppercase text-accent">Pas {index + 1}</p>
                  <h3 className="mt-2 text-base font-semibold text-brand-900">{step}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide space-y-8">
            <div className="space-y-3">
              <p className="badge">Testimoniale</p>
              <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Ce spun clienții</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {siteConfig.testimonials.map((testimonial) => (
                <article key={testimonial.name} className="card">
                  <p className="text-sm text-brand-700">"{testimonial.quote}"</p>
                  <p className="mt-4 text-sm font-semibold text-brand-900">
                    {testimonial.name}, {testimonial.city}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide space-y-8">
            <div className="space-y-3">
              <p className="badge">FAQ</p>
              <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Întrebări frecvente</h2>
            </div>
            <div className="space-y-4">
              {siteConfig.faq.map((faq) => (
                <article key={faq.question} className="card">
                  <h3 className="text-base font-semibold text-brand-900">{faq.question}</h3>
                  <p className="mt-2 text-sm text-brand-700">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding">
          <div className="container-wide space-y-8">
            <div className="space-y-3">
              <p className="badge">Contact</p>
              <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Discutăm proiectul tău și revenim rapid cu o ofertă</h2>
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

                <article className="card overflow-hidden p-0">
                  <iframe
                    title="Hartă sediu"
                    src="https://www.google.com/maps?q=Targu%20Mures&output=embed"
                    className="h-72 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </article>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
