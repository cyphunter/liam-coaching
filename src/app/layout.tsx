import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import { ReducedMotionProvider } from "@/components/motion/reduced-motion";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { BackToTop } from "@/components/public/back-to-top";
import type { Person, WebSite, WithContext } from "schema-dts";
import "./globals.css";

const fontBody = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const twitterHandle = siteConfig.seo.twitterHandle
  ? `@${siteConfig.seo.twitterHandle.replace(/^@/, "")}`
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legal.publisher }],
  creator: siteConfig.legal.publisher,
  publisher: siteConfig.legalName,
  category: "Coaching commercial · Closing",
  keywords: siteConfig.seo.globalKeywords.join(", "),
  formatDetection: { email: false, address: false, telephone: false },
  manifest: "/manifest.webmanifest",
  alternates: { canonical: canonicalUrl("/") },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: siteConfig.name,
    url: canonicalUrl("/"),
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    ...(twitterHandle ? { creator: twitterHandle, site: twitterHandle } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  ...(siteConfig.seo.googleSiteVerification || siteConfig.seo.bingSiteVerification
    ? {
        verification: {
          ...(siteConfig.seo.googleSiteVerification
            ? { google: siteConfig.seo.googleSiteVerification }
            : {}),
          ...(siteConfig.seo.bingSiteVerification
            ? { other: { "msvalidate.01": siteConfig.seo.bingSiteVerification } }
            : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#06070f" },
    { media: "(prefers-color-scheme: dark)", color: "#06070f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personId = `${siteConfig.url}#person`;
const websiteId = `${siteConfig.url}#website`;

const personSchema: WithContext<Person> = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  image: `${siteConfig.url}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.contact.city,
    postalCode: siteConfig.contact.postalCode,
    addressRegion: siteConfig.contact.region,
    addressCountry: siteConfig.contact.country,
  },
  knowsLanguage: "fr-FR",
  knowsAbout: [
    "Closing",
    "Setting",
    "Vente B2B et B2C",
    "Structuration d'offre",
    "Process de vente",
    "Traitement des objections",
    "Analyse de calls de vente",
    "Coaching de vente pour indépendants",
    "Scaling commercial",
  ],
  sameAs: Object.values(siteConfig.social).filter(Boolean),
};

const websiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: siteConfig.locale,
  description: siteConfig.description,
  publisher: { "@id": personId },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      className={`${fontBody.variable} ${fontDisplay.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-noir-900 focus:px-4 focus:py-2 focus:text-ivory"
        >
          Aller au contenu principal
        </a>
        <JsonLd schema={personSchema} />
        <JsonLd schema={websiteSchema} />
        <ReducedMotionProvider>
          <ScrollProgress />
          {children}
          <BackToTop />
        </ReducedMotionProvider>
      </body>
    </html>
  );
}
