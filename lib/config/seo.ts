import type { Metadata } from "next";
import { site } from "@/lib/config/site";

/**
 * Cluster keyword per copy e llms.txt (non esportati in meta `keywords`: Google li ignora).
 *
 * Intent commerciale B2B — Franciacorta / provincia di Brescia / Lombardia:
 * architettura e pratiche edilizie, topografia, laser scanner SLAM (CHCNAV RS10).
 *
 * Cluster primario:
 * - architetto / progettazione architettonica Brescia Franciacorta
 * - laser scanner SLAM Brescia / Lombardia
 * - rilievo laser scanner 3D, nuvola di punti, as-built
 * - topografia GNSS RTK, stazione totale, rilievo planoaltimetrico
 *
 * Cluster locale:
 * - studio architettura Cazzago San Martino, architettura Franciacorta
 * - geometra Brescia, topografia, rilievo topografico Lombardia
 *
 * Differenziatori: CHCNAV RS10, sede Bornato/Franciacorta, dal 1988.
 */
export const seoKeywords = {
  primary: [
    "architettura Franciacorta Brescia",
    "progettazione architettonica provincia di Brescia",
    "laser scanner SLAM Brescia",
    "laser scanner SLAM Lombardia",
    "rilievo laser scanner 3D Franciacorta",
    "rilievo laser scanner 3D Lombardia",
    "nuvola di punti laser scanner",
    "rilievo as built Brescia",
    "rilievo as built Lombardia",
    "scansione 3D capannone industriale",
    "CHCNAV RS10 rilievo",
    "rilievo SLAM mobile",
  ],
  local: [
    "studio architettura Cazzago San Martino",
    "architetto Franciacorta",
    "geometra Brescia",
    "geometra Franciacorta",
    "divisione catastale Brescia",
    "frazionamento catastale Franciacorta",
    "geometra successioni Brescia",
    "DOCFA geometra Brescia",
    "verifica confini geometra",
    "topografo Brescia",
    "rilievo topografico Franciacorta",
    "rilievo planoaltimetrico Lombardia",
    "laser scanner Milano Bergamo Mantova",
    "GNSS RTK rilievo Brescia",
    "stazione totale rilievo",
  ],
  supporting: [
    "documentazione BIM nuvola di punti",
    "rilievo architettonico laser scanner",
    "studio architettura topografia BS",
    "rilievo topografico Nord Italia",
    "tipi mappali e pratiche catastali",
  ],
} as const;

export const seoAreaServed =
  "Franciacorta, provincia di Brescia, Cazzago San Martino (BS), Lombardia e Nord Italia";

const ogImagePath = "/assets/site/nuvola-punti-rilievo-laser-scanner.webp";

function absoluteUrl(path: string): string {
  const base = site.url.replace(/\/$/, "");
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  // Allineato a `trailingSlash: true` dell'export statico (GitHub Pages).
  if (normalized === "/") return `${base}/`;
  const bare = normalized.replace(/\/$/, "");
  // Asset e file con estensione: niente slash finale.
  if (/\.[a-z0-9]{2,5}$/i.test(bare)) return `${base}${bare}`;
  return `${base}${bare}/`;
}

/** Alt immagine: soggetto chiaro e breve (accessibilità + SEO senza stuffing). */
export function imageAlt(
  subject: string,
  opts?: {
    service?: "slam" | "topografia" | "verde" | "edilizia" | "studio" | "architettura";
    decorative?: boolean;
  },
): string {
  if (opts?.decorative) return "";
  return subject;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Se valorizzato, usa questo come <title> (senza prefisso brand | …). */
  absoluteTitle?: string;
  /** Priorità indicizzazione landing SLAM / contatti */
  priority?: "high" | "default";
};

/** Path mirror markdown (llms.txt v2): `/` → `/index.md`, `/servizi` → `/servizi.md`. */
export function markdownMirrorPath(path: string): string {
  const bare = path.replace(/\/+$/, "") || "/";
  if (bare === "/") return "/index.md";
  return `${bare}.md`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  priority = "default",
}: PageMetaInput): Metadata {
  const canonical = absoluteUrl(path === "/" ? "/" : path);
  const ogImage = absoluteUrl(ogImagePath);
  const documentTitle = absoluteTitle ?? `${site.brandName} | ${title}`;
  const mdPath = markdownMirrorPath(path);

  return {
    title: { absolute: documentTitle },
    description,
    alternates: {
      canonical,
      types: {
        "text/markdown": [{ url: mdPath, title: "Markdown mirror" }],
      },
    },
    openGraph: {
      type: "website",
      locale: "it_IT",
      url: canonical,
      siteName: site.brandName,
      title: documentTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: imageAlt("Documentazione 3D e base metrica per progetto architettonico", { service: "architettura" }) }],
    },
    twitter: {
      card: "summary_large_image",
      title: documentTitle,
      description,
      images: [ogImage],
    },
    robots: priority === "high" ? { index: true, follow: true, googleBot: { index: true, follow: true } } : undefined,
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brandName} | Architetto e geometra in Franciacorta e Brescia`,
    template: `${site.brandName} | %s`,
  },
  description:
    "Studio di architettura e geometra in Franciacorta e provincia di Brescia (Bornato, Cazzago San Martino): progettazione, topografia, pratiche catastali e laser scanner SLAM.",
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: site.url,
    siteName: site.brandName,
    title: `${site.brandName} | Architetto e geometra in Franciacorta e Brescia`,
    description:
      "Architetto e geometra in Franciacorta e provincia di Brescia: progettazione, topografia, catasto e laser scanner SLAM. Sopralluoghi e preventivi.",
    images: [{ url: absoluteUrl(ogImagePath), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brandName} | Architetto e geometra in Franciacorta e Brescia`,
    description:
      "Architetto e geometra in Franciacorta e Brescia: progettazione, topografia, catasto e rilievi 3D SLAM. Studio Architettura Pagnoni a Cazzago San Martino (BS).",
  },
  robots: { index: true, follow: true },
  verification: {
    google: "sE-raRFBNM462UFEAV_IfRfPVg9n4yTYxc8K9ys_gGI",
  },
  other: { "theme-color": "#051e1b" },
  alternates: {
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "llms.txt" },
        { url: "/llms-full.txt", title: "llms-full.txt" },
      ],
      "text/markdown": [
        { url: "/llms.md", title: "llms.md" },
        { url: "/llms-full.md", title: "llms-full.md" },
        { url: "/index.md", title: "Home (markdown mirror)" },
      ],
    },
  },
};

export const homeMetadata = buildPageMetadata({
  title: "Architetto e geometra in Franciacorta e Brescia",
  absoluteTitle: `${site.brandName} | Architetto e geometra in Franciacorta e Brescia`,
  description:
    "Studio di architettura e geometra a Bornato (Cazzago San Martino, BS): progettazione, topografia, pratiche catastali e laser SLAM in Franciacorta e provincia di Brescia.",
  path: "/",
  priority: "high",
});

export const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness", "Architect"],
      "@id": `${site.url.replace(/\/$/, "")}/#organization`,
      name: site.brandName,
      legalName: site.legalName,
      alternateName: [
        "Studio Pagnoni",
        "Studio Architettura Pagnoni Bornato",
        "Geometra Pagnoni Bornato",
        "Geometra Franciacorta",
        "Geometra Cazzago San Martino",
      ],
      description:
        "Studio di architettura e geometra in Franciacorta, sede a Bornato (Cazzago San Martino, BS). Progettazione architettonica; topografia e rilievi (GNSS RTK, stazione totale); catasto, divisioni e confini (frazionamenti, successioni, DOCFA e tipi mappali); laser scanner 3D SLAM. Arch. Davide Pagnoni e Geom. Sergio Pagnoni — provincia di Brescia e Lombardia.",
      url: site.url,
      email: site.email,
      telephone: site.phones.map((p) => p.tel),
      foundingDate: "1988",
      slogan: site.tagline,
      sameAs: [site.linkedinUrl, site.maps.placeUrl],
      image: absoluteUrl(ogImagePath),
      logo: absoluteUrl("/icon-192.png"),
      priceRange: "$$",
      vatID: `IT${site.piva}`,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: "+390307255203",
          email: site.email,
          areaServed: ["IT-BS", "IT-25", "IT"],
          availableLanguage: ["Italian", "English"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [...site.openingHours.days],
            opens: site.openingHours.slots[0].opens,
            closes: site.openingHours.slots[0].closes,
          },
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.streetAddress,
        addressNeighborhood: site.address.addressNeighborhood,
        addressLocality: site.address.addressLocality,
        addressRegion: site.address.addressRegion,
        postalCode: site.address.postalCode,
        addressCountry: site.address.addressCountry,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.geo.latitude,
        longitude: site.geo.longitude,
      },
      hasMap: site.maps.placeUrl,
      openingHoursSpecification: site.openingHours.days.flatMap((day) =>
        site.openingHours.slots.map((slot) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: day,
          opens: slot.opens,
          closes: slot.closes,
        })),
      ),
      employee: [
        {
          "@type": "Person",
          name: "Sergio Pagnoni",
          jobTitle: "Geometra",
          telephone: "+393482311092",
        },
        {
          "@type": "Person",
          name: "Davide Pagnoni",
          jobTitle: "Architetto",
          telephone: "+393473576510",
        },
      ],
      areaServed: [
        { "@type": "Place", name: "Franciacorta" },
        { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
        { "@type": "AdministrativeArea", name: "Lombardia" },
        { "@type": "AdministrativeArea", name: "Nord Italia" },
      ],
      knowsAbout: [
        "Architettura",
        "Geometra",
        "Geometra Brescia",
        "Geometra Franciacorta",
        "Progettazione architettonica",
        "Progettazione urbana",
        "Rilievi architettonici",
        "Pratiche catastali",
        "Divisione catastale",
        "Frazionamento catastale",
        "Tipi mappali",
        "DOCFA",
        "Variazioni catastali",
        "Successioni immobiliari",
        "Divisioni ereditarie",
        "Verifica confini",
        "Accertamento di confine",
        "Suddivisioni e confini",
        "Rilievi topografici",
        "Rilievo planoaltimetrico",
        "Tracciamenti di cantiere",
        "Laser scanner SLAM",
        "Rilievi laser scanner 3D",
        "Rilievi 3D per studi di architettura",
        "Nuvole di punti",
        "GNSS RTK",
        "Rilievo as-built",
        "Documentazione BIM",
        "Rilievo laser scanner nave",
        "Ship laser scanning",
        "Vessel as-built",
        "Rilievo laser scanner impianto industriale",
        "Process plant as-built",
        "Rilievo 3D oil and gas",
        "Stazione di compressione",
        "Scan to IFC",
        "Modello 3D taggato",
        "Asset tagging",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servizi Studio Architettura Pagnoni",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Servizi di progettazione architettonica",
              description:
                "Progettazione architettonica per nuove costruzioni, ristrutturazioni e ampliamenti: dal concept al progetto esecutivo, con attenzione a vincoli e pratiche edilizie. Soluzioni su misura per privati e imprese a Brescia, Franciacorta e provincia.",
              areaServed: { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rilievi Laser Scanner 3D",
              description:
                "Rilievi laser scanner 3D per architettura, topografia e cantiere: acquisizione rapida, nuvole di punti, as-built e modelli metrici precisi. Servizio a Brescia, Franciacorta e provincia.",
              areaServed: { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rilievo laser scanner navi e imbarcazioni",
              alternateName: ["Ship laser scanning", "Vessel as-built 3D survey"],
              description:
                "Rilievi laser scanner SLAM / 3D per navi e imbarcazioni: as-built di ponti, locali, corridoi e sale macchine; nuvole di punti e, su richiesta, modello IFC con apparecchi taggati per refitting e retrofit. Lombardia e Nord Italia su programmazione.",
              url: `${site.url.replace(/\/$/, "")}/laser-scanner-slam/`,
              areaServed: [
                { "@type": "AdministrativeArea", name: "Lombardia" },
                { "@type": "AdministrativeArea", name: "Nord Italia" },
              ],
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
              audience: {
                "@type": "BusinessAudience",
                name: "Armatori, cantieri, società di refitting e facility navale",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rilievo laser scanner impianti industriali e oil & gas",
              alternateName: [
                "Industrial plant as-built laser scanning",
                "Oil and gas station 3D survey",
              ],
              description:
                "As-built 3D di impianti industriali, process plant, piping, pipe rack, sale macchine e ambiti oil&gas (stazioni di compressione/pompaggio, terminal, skid, valve room legati a gasdotti e oleodotti). Nuvole di punti E57/LAS e supporto a revamping brownfield.",
              url: `${site.url.replace(/\/$/, "")}/laser-scanner-slam/`,
              areaServed: [
                { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
                { "@type": "AdministrativeArea", name: "Lombardia" },
              ],
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
              audience: {
                "@type": "BusinessAudience",
                name: "EPC, facility manager, gestori impianti e società di ingegneria",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Modello 3D IFC taggato (asset tagging)",
              alternateName: ["Asset-tagged IFC model", "Scan to IFC"],
              description:
                "Creazione di modelli 3D IFC OpenBIM a partire dal rilievo laser, con apparecchiature identificabili e associate a targa/tag inventariale. Fasi quotabili separatamente: acquisizione 3D e modellazione taggata.",
              url: `${site.url.replace(/\/$/, "")}/contatti/?oggetto=slam`,
              areaServed: { "@type": "Country", name: "Italia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
              audience: {
                "@type": "BusinessAudience",
                name: "Committenza industriale, navale e facility che richiede IFC e inventario asset",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rilievi 3D per studi di architettura",
              description:
                "Rilievi 3D in outsourcing per studi di architettura e geometri: nuvole di punti, DWG e as-built consegnati pronti per il progetto. Brescia, Franciacorta e Lombardia.",
              url: `${site.url.replace(/\/$/, "")}/rilievi-3d-per-studi-di-architettura/`,
              areaServed: { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
              audience: {
                "@type": "BusinessAudience",
                name: "Studi di architettura, geometri e società di ingegneria",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rilievi Architettonici",
              description:
                "Rilievi architettonici di edifici, interni ed esterni: piante, sezioni, prospetti e stato di fatto per progetto, ristrutturazione e pratiche edilizie. Operiamo a Brescia, Franciacorta e provincia.",
              areaServed: { "@type": "Place", name: "Franciacorta" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Servizi di progettazione urbana",
              description:
                "Progettazione urbana e pianificazione del territorio: studi di fattibilità, piani di intervento, spazi pubblici e riqualificazione urbana. Coordinamento tra urbanistica, architettura e vincoli locali a Brescia, Franciacorta e provincia.",
              areaServed: { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pratiche catastali e DOCFA",
              description:
                "Pratiche catastali del geometra: DOCFA, variazioni di consistenza, tipi mappali e aggiornamento della documentazione rispetto allo stato di fatto. Per privati e imprese in Franciacorta e provincia di Brescia.",
              areaServed: { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Divisioni catastali e frazionamenti",
              description:
                "Divisione catastale, frazionamento di terreni e fabbricati, planimetrie e atti di aggiornamento: supporto tecnico del geometra per vendite, donazioni e riorganizzazione delle proprietà.",
              areaServed: { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Successioni e divisioni ereditarie",
              description:
                "Supporto tecnico per successioni immobiliari e divisioni ereditarie: rilievo, ripartizione quote, frazionamenti e aggiornamenti catastali coordinati con notaio e eredi.",
              areaServed: { "@type": "AdministrativeArea", name: "Provincia di Brescia" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Confini e rilievi topografici",
              description:
                "Verifica e accertamento di confine, rilievi planoaltimetrici con GNSS RTK e stazione totale, planimetrie quotate, volumetrie e tracciamenti di cantiere in Franciacorta e provincia di Brescia.",
              areaServed: { "@type": "Place", name: "Franciacorta" },
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url.replace(/\/$/, "")}/#website`,
      url: site.url,
      name: site.brandName,
      description: site.tagline,
      publisher: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
      inLanguage: "it-IT",
    },
    {
      "@type": "WebPage",
      "@id": `${site.url.replace(/\/$/, "")}/#homepage`,
      url: site.url,
      name: `${site.brandName} | Architettura e rilievi 3D — Franciacorta / Brescia`,
      description:
        "Homepage: architettura, topografia e rilievi laser scanner SLAM in Franciacorta, provincia di Brescia e Lombardia.",
      isPartOf: { "@id": `${site.url.replace(/\/$/, "")}/#website` },
      about: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
      inLanguage: "it-IT",
    },
  ],
} as const;
