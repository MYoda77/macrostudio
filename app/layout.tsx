import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://macrostudio.dev"),
  title: {
    default: "MacroStudio.dev — Design & Development studio",
    template: "%s · MacroStudio.dev",
  },
  description:
    "An independent product studio in Cardiff. We design the thing and write the code that runs it — one team, blank canvas to deployed build.",
  openGraph: {
    title: "MacroStudio.dev — Design & Development studio",
    description: "One studio for design and engineering. Blank canvas to deployed build.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const dark = cookies().get("theme")?.value === "dark";
  return (
    <html lang="en" className={dark ? "dark" : ""}>
      <body>
        <Nav initialDark={dark} />
        {children}
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
