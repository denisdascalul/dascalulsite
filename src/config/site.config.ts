export type Service = {
  id: string;
  name: string;
  shortDescription: string;
  includes: string[];
  process: string[];
};

export type PortfolioProject = {
  id: string;
  title: string;
  category:
    | "Zidării"
    | "Tencuieli"
    | "Amenajări curți"
    | "Compartimentări"
    | "Izolații & fundații"
    | "Lucrări industriale";
  bullets: string[];
  image: string;
};

export const siteConfig = {
  company: {
    name: "Dascălul Select Construct S.R.L.",
    phonePrimary: "0755386361",
    phoneSecondary: "0744922371",
    whatsapp: "+40755386361",
    whatsappLink: "https://wa.me/40755386361",
    email: "dascalulselectconstruct@gmail.com",
    area: "Mureș - Cluj - Bistrița (Transilvania Centrală)",
    program: [
      "Luni-Vineri 08:00-18:00",
      "Sâmbătă 09:00-14:00",
      "Duminică: închis / urgențe la telefon"
    ]
  },
  seo: {
    title: "Dascălul Select Construct S.R.L. | Construcții, pavaj, zidării și finisaje",
    description:
      "Dascălul Select Construct S.R.L. oferă lucrări de construcții în Mureș, Cluj și Bistrița: pavaj, tencuieli, zidării, amenajări interioare și curți la cheie. Sună acum pentru ofertă.",
    url: "https://www.dascalulselectconstruct.ro",
    ogImage: "/images/og-image.svg"
  },
  nav: [
    { label: "Servicii", href: "#servicii" },
    { label: "Portofoliu", href: "#portofoliu" },
    { label: "De ce noi", href: "#de-ce-noi" },
    { label: "Proces", href: "#proces" },
    { label: "Contact", href: "#contact" }
  ],
  hero: {
    title: "Construcții executate corect, cu termene realiste și comunicare clară",
    subtitle:
      "Echipă dedicată pentru lucrări rezidențiale și comerciale: pavaj, zidării, tencuieli, amenajări interioare și curți la cheie în Mureș, Cluj și Bistrița.",
    image: "/images/hero.svg"
  },
  services: [
    {
      id: "pavaj",
      name: "Pavaj",
      shortDescription:
        "Montaj pavaje, borduri și pregătire strat suport pentru curți și alei.",
      includes: [
        "Trasare suprafață și cotare corectă",
        "Pregătire strat suport, compactare și nivelare",
        "Montaj pavaj, borduri și finisare rosturi"
      ],
      process: [
        "Stabilim modelul, panta și zonele de trafic",
        "Executăm fundația și straturile tehnice",
        "Montăm elementele și verificăm planeitatea finală"
      ]
    },
    {
      id: "tencuieli",
      name: "Tencuieli",
      shortDescription:
        "Tencuieli mecanizate/manuale și finisaje pentru interior și exterior.",
      includes: [
        "Pregătire suport și amorsare",
        "Aplicare tencuială mecanizată sau manuală",
        "Corecții și finisare pentru strat ulterior"
      ],
      process: [
        "Evaluăm tipul pereților și nivelul de corecție",
        "Alegem sistemul optim în funcție de spațiu",
        "Predăm suprafețele curate, gata de finisaj"
      ]
    },
    {
      id: "zidarii",
      name: "Zidării",
      shortDescription:
        "Zidărie cărămidă/BCA, reparații, compartimentări și completări.",
      includes: [
        "Ridicare pereți din cărămidă sau BCA",
        "Reparații locale și consolidări punctuale",
        "Compartimentări și închideri funcționale"
      ],
      process: [
        "Marcăm axele și verificăm aliniamentele",
        "Executăm zidăria pe etape cu control permanent",
        "Pregătim structura pentru tencuieli și instalații"
      ]
    },
    {
      id: "amenajari-interioare",
      name: "Amenajări interioare",
      shortDescription:
        "Renovări, glet, zugrăveli, finisaje și reamenajări.",
      includes: [
        "Reparații pereți și aplicare glet",
        "Zugrăveli, vopsitorii și finisaje decorative",
        "Refacere spații pentru utilizare imediată"
      ],
      process: [
        "Planificăm etapele pe camere sau zone",
        "Protejăm suprafețele și executăm lucrările curate",
        "Facem verificare finală și retușuri"
      ]
    },
    {
      id: "instalatii-electrice",
      name: "Instalații electrice casnice",
      shortDescription:
        "Trasee, tablou, prize/iluminat, verificări.",
      includes: [
        "Trasare circuite și montaj trasee electrice",
        "Montaj tablou, aparataj, prize și corpuri iluminat",
        "Verificări funcționale și punere în siguranță"
      ],
      process: [
        "Definim consumatorii și traseele optime",
        "Executăm cablarea și montajul echipamentelor",
        "Testăm circuitele și predăm documentarea minimă"
      ]
    },
    {
      id: "demolari",
      name: "Demolări",
      shortDescription:
        "Demolări controlate, decopertări și evacuare moloz (la cerere).",
      includes: [
        "Demontări și demolări punctuale controlate",
        "Decopertări pereți, șape sau finisaje vechi",
        "Sortare și evacuare moloz la cerere"
      ],
      process: [
        "Stabilim clar zona de intervenție și protecțiile",
        "Demolăm etapizat pentru siguranță",
        "Lăsăm zona pregătită pentru faza următoare"
      ]
    },
    {
      id: "amenajari-curti",
      name: "Amenajări curți",
      shortDescription:
        "Curți la cheie: nivelare, drenaj, rigole, pavaj și detalii.",
      includes: [
        "Nivelare teren și modelare pantă",
        "Execuție drenaj, rigole și evacuare ape",
        "Pavaj, borduri și detalii de finisaj"
      ],
      process: [
        "Analizăm terenul și drenajul necesar",
        "Organizăm lucrările în etape logice",
        "Finalizăm cu detalii care cresc durabilitatea"
      ]
    }
  ] as Service[],
  whyUs: [
    "Echipă serioasă, comunicare clară",
    "Execuție curată, atenție la detalii",
    "Planificare pe etape, termene realiste",
    "Ofertare transparentă",
    "Garanție conform legislației în vigoare"
  ],
  processSteps: [
    "Evaluare & măsurători",
    "Ofertă clară",
    "Execuție",
    "Recepție"
  ],
  testimonials: [
    {
      name: "Andrei Pop",
      city: "Târgu Mureș",
      quote:
        "Am primit ofertă clară și lucrarea a fost finalizată exact în intervalul discutat. Recomand pentru seriozitate."
    },
    {
      name: "Elena Rusu",
      city: "Cluj-Napoca",
      quote:
        "Echipa a lucrat curat și organizat. Comunicarea a fost foarte bună pe tot parcursul proiectului."
    },
    {
      name: "Mihai Sava",
      city: "Bistrița",
      quote:
        "Rezultatul final arată foarte bine, iar etapele au fost explicate clar de la început."
    }
  ],
  faq: [
    {
      question: "În ce zone lucrați?",
      answer:
        "Executăm lucrări în Mureș, Cluj și Bistrița, în funcție de disponibilitatea echipei și dimensiunea proiectului."
    },
    {
      question: "Cum se face ofertarea?",
      answer:
        "După o discuție inițială și, dacă este necesar, o evaluare la fața locului, primiți ofertă detaliată pe etape."
    },
    {
      question: "Asigurați și materiale?",
      answer:
        "La cerere, putem include materialele în ofertă sau putem lucra cu materiale furnizate de beneficiar."
    },
    {
      question: "În cât timp începeți lucrările?",
      answer:
        "Termenul de începere depinde de gradul de încărcare și complexitatea proiectului. Comunicăm realist înainte de semnare."
    },
    {
      question: "Oferiți garanție?",
      answer:
        "Da, oferim garanție conform legislației în vigoare, menționată explicit în documentele contractuale."
    }
  ],
  portfolioProjects: [
    {
      id: "zidarie-extindere",
      title: "Zidărie și extindere construcție rezidențială",
      category: "Zidării",
      bullets: [
        "zidărie cărămidă și completări structurale",
        "pregătire suport pentru tencuieli exterioare"
      ],
      image: "/images/portfolio-1.svg"
    },
    {
      id: "izolatie-fundatie",
      title: "Izolație fundație și drenaj perimetral",
      category: "Izolații & fundații",
      bullets: [
        "montaj termoizolație fundație",
        "protecție și corecții zone critice"
      ],
      image: "/images/portfolio-2.svg"
    },
    {
      id: "compartimentari-bca",
      title: "Compartimentări interioare zidărie BCA",
      category: "Compartimentări",
      bullets: ["compartimentări complete", "pregătire pereți pentru finisaje"],
      image: "/images/portfolio-3.svg"
    },
    {
      id: "tencuieli-hala",
      title: "Tencuieli și finisaje hală industrială",
      category: "Lucrări industriale",
      bullets: [
        "tencuieli suprafețe mari",
        "corecții și pregătire suport"
      ],
      image: "/images/portfolio-4.svg"
    },
    {
      id: "curte-rezidentiala",
      title: "Amenajare curte cu rigole și pavaj",
      category: "Amenajări curți",
      bullets: ["nivelare și drenaj", "montaj borduri și pavaj"],
      image: "/images/portfolio-5.svg"
    },
    {
      id: "refacere-fatada",
      title: "Tencuieli decorative pentru fațadă",
      category: "Tencuieli",
      bullets: ["refacere strat suport", "finisaj exterior uniform"],
      image: "/images/portfolio-6.svg"
    }
  ] as PortfolioProject[],
  portfolioCategories: [
    "Toate",
    "Zidării",
    "Tencuieli",
    "Amenajări curți",
    "Compartimentări",
    "Izolații & fundații",
    "Lucrări industriale"
  ] as const
};

export type PortfolioCategory = (typeof siteConfig.portfolioCategories)[number];
