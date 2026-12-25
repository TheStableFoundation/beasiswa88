import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export const viewport: Viewport = { themeColor: "#f5502d" };

export const metadata: Metadata = {
  metadataBase: new URL("https://beasiswa88.5mb.app"),
  title: {
    default: "Beasiswa88",
    template: "%s · Beasiswa88",
  },
  description:
    "Rencana 88 hari menuju beasiswamu: deadline dalam WIB, tugas per tahap, dan sumber resmi.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Beasiswa88",
    description:
      "Rencana 88 hari menuju beasiswamu.",
    url: "https://beasiswa88.5mb.app",
    siteName: "Beasiswa88",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beasiswa88",
    description:
      "Rencana 88 hari menuju beasiswamu.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.className}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
