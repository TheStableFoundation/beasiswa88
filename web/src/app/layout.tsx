import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://beasiswa88.5mb.app"),
  title: {
    default: "Beasiswa88",
    template: "%s · Beasiswa88",
  },
  description:
    "Beasiswa88 bantu kamu pilih jalur beasiswa, rapikan dokumen, dan mulai tanpa panik.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Beasiswa88",
    description:
      "Pilih jalur beasiswa, rapikan dokumen, lalu lanjut pelan-pelan.",
    url: "https://beasiswa88.5mb.app",
    siteName: "Beasiswa88",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/app-icon.jpg",
        width: 1024,
        height: 1024,
        alt: "Beasiswa88 logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beasiswa88",
    description:
      "Pilih jalur beasiswa, rapikan dokumen, lalu lanjut pelan-pelan.",
    images: ["/app-icon.jpg"],
  },
  icons: {
    icon: "/app-icon.jpg",
    apple: "/app-icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <div className="page-root">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
