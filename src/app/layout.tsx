import type { Metadata, Viewport } from "next";
import { Geist, Chivo_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import { Cursor } from "@/components/chrome/Cursor";
import { SmoothScroll } from "@/components/chrome/SmoothScroll";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

/* The same mono the reference uses, and the one place mono is load-bearing:
   labels that name a value, a duration or an identifier. */
const chivoMono = Chivo_Mono({
  variable: "--font-chivo-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  keywords: [
    "software development company",
    "custom software development",
    "web application development",
    "mobile app development",
    "AI integration",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  // Matches --ink-950 in each theme, so the browser chrome follows the page.
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#faf8f3" },
  ],
  colorScheme: "dark light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/brand/logo-white.svg`,
  slogan: site.tagline,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.countryCode,
  },
  areaServed: "Worldwide",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    telephone: site.phone,
    areaServed: "Worldwide",
    availableLanguage: ["English"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script below adds `js` to this
    // element's class list before React hydrates, which is a deliberate
    // mismatch, not a bug.
    <html
      lang="en"
      className={`${geist.variable} ${chivoMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Resolves the theme before the body parses, so the first paint is
            already correct and there is no flash of the wrong one. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {/* Runs before the rest of the body parses. Every animated start state
            is scoped to html.js, so without this class the page renders fully
            visible rather than blank — and with it, nothing ever flashes into
            view and then hides.

            The IntersectionObserver check is the whole safety net: the reveals
            are driven by an observer, so if the API is missing the class is
            never added and nothing is hidden waiting on it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if("IntersectionObserver" in window)document.documentElement.classList.add("js")`,
          }}
        />
        <script
          type="application/ld+json"
          // Static object defined above — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:text-accent-on"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
