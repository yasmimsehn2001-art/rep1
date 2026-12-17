import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { absoluteUrl } from "@/lib/asset-path";
import { storeConfig } from "@/lib/store-config";
import "./globals.css";

const serifDisplay = Instrument_Serif({
  variable: "--font-serif-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${storeConfig.name} — Arte feita à mão`,
    template: `%s | ${storeConfig.name}`,
  },
  description: storeConfig.description,
  metadataBase: new URL(storeConfig.siteUrl),
  // Link previews (WhatsApp, Instagram, Facebook): defaults; product pages override.
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: storeConfig.name,
    title: `${storeConfig.name} — Arte feita à mão`,
    description: storeConfig.description,
    url: absoluteUrl("/"),
    images: [{ url: absoluteUrl("/imagens/logo-atelie.png"), width: 256, height: 256, alt: storeConfig.name }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${serifDisplay.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFab />
      </body>
    </html>
  );
}
