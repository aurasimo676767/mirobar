import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { getSiteConfig } from "@/lib/config-store";

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await getSiteConfig();
  return {
    title: siteConfig.name,
    description: siteConfig.tagline,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// Niente stile qui basato sulla config del sito: il tema (colori, font,
// sfondo) del locale è pensato per la sola pagina pubblica ed è applicato
// lì (app/page.tsx). Il pannello /admin resta sempre con un tema fisso,
// indipendente da quello scelto per il sito del cliente.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
