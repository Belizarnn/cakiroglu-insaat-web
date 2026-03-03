import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SessionProvider } from "@/components/providers/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Çakıroğlu İnşaat A.Ş.",
  description: "Kocaeli / Gölcük merkezli inşaat firması. Konut, villa ve ticari projeler.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gölcük",
    addressRegion: "Kocaeli",
    addressCountry: "TR",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://cakiroglu-insaat.com"),
  title: {
    default: "Çakıroğlu İnşaat A.Ş. | Kocaeli İnşaat Firması",
    template: "%s | Çakıroğlu İnşaat A.Ş.",
  },
  description:
    "Kocaeli / Gölcük merkezli inşaat firmamız, konut, villa ve ticari projelerde deneyimli kadrosuyla hizmet vermektedir.",
  keywords: ["inşaat", "Kocaeli", "Gölcük", "konut", "villa", "ticari proje"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <SessionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
