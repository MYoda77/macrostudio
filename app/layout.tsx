import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});
// Archivo, wdth=125 ("Expanded") static instances — not downloadable as a
// separate "Archivo Expanded" family via next/font/google, so self-hosted here.
const archivoExpanded = localFont({
  src: [
    {
      path: "../assets/fonts/archivo-expanded-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/archivo-expanded-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../assets/fonts/archivo-expanded-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../assets/fonts/archivo-expanded-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MacroStudio.dev",
  url: "https://www.macrostudio.dev",
  description:
    "Independent design & development product studio in Cardiff, UK — one team, blank canvas to deployed build.",
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cardiff",
    addressCountry: "GB",
  },
  sameAs: [
    "https://github.com/MYoda77",
    "https://www.linkedin.com/in/zoltan-csete-376b92138/",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.macrostudio.dev"),
  // Each page names its own address at www.macrostudio.dev as the real one, so
  // a copy of the site served anywhere else is not indexed in its place.
  alternates: { canonical: "./" },
  title: {
    default: "MacroStudio.dev — Design & Development studio",
    template: "%s · MacroStudio.dev",
  },
  description:
    "An independent product studio in Cardiff. We design the thing and write the code that runs it — one team, blank canvas to deployed build.",
  openGraph: {
    title: "MacroStudio.dev — Design & Development studio",
    description:
      "One studio for design and engineering. Blank canvas to deployed build.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const dark = cookieStore.get("theme")?.value === "dark";
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${jetbrainsMono.variable} ${archivoExpanded.variable} ${dark ? "dark" : ""}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Nav initialDark={dark} />
        <main id="main-content">{children}</main>
        <Footer />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
