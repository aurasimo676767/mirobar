import type { Metadata, Viewport } from "next";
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteConfig = await getSiteConfig();
  const cssVars = {
    "--accent": siteConfig.accentColor,
    backgroundColor: siteConfig.backgroundColor,
  } as React.CSSProperties;

  return (
    <html lang="it">
      <body style={cssVars}>{children}</body>
    </html>
  );
}
