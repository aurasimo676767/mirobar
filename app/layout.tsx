import type { Metadata, Viewport } from "next";
import "./globals.css";
import siteConfig from "@/config/site.config";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.tagline,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
