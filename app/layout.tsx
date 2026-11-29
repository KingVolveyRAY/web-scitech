import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/site-shell";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SciTech Academy — Les Robotik, Coding & STEM",
  description: "Program Robotik, Coding, dan STEM untuk anak dan remaja, kelas kompetisi, serta kerja sama intrakurikuler dan ekstrakurikuler sekolah.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body id="beranda">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
