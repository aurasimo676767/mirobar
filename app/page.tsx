import Image from "next/image";
import {
  Inter,
  Poppins,
  Playfair_Display,
  JetBrains_Mono,
  Lora,
} from "next/font/google";
import { getSiteConfig } from "@/lib/config-store";
import LinkButton from "@/components/LinkButton";
import Footer from "@/components/Footer";
import AdBanner from "@/components/AdBanner";
import type { FontId } from "@/config/site.config";

// Il contenuto viene da Vercel Blob e può cambiare in qualsiasi momento
// dalla dashboard /admin: niente caching statico, va letto ad ogni richiesta.
export const dynamic = "force-dynamic";

// Test Adsterra: banner 320x50 (unico formato che sta nel layout mobile senza
// sfondare). Per toglierlo basta rimuovere questa costante e il blocco che la usa
// più sotto; per cambiare rete pubblicitaria basta sostituire AdBanner.
const ADSTERRA_BANNER_ZONE_KEY = "745c98467f4f270b0f82b661f8e75bc9";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });

const FONT_VARS = [
  inter.variable,
  poppins.variable,
  playfair.variable,
  jetbrainsMono.variable,
  lora.variable,
].join(" ");

const FONT_FAMILY: Record<FontId, string> = {
  inter: "var(--font-inter)",
  poppins: "var(--font-poppins)",
  playfair: "var(--font-playfair)",
  "jetbrains-mono": "var(--font-jetbrains-mono)",
  lora: "var(--font-lora)",
};

export default async function Home() {
  const siteConfig = await getSiteConfig();

  const isLight = siteConfig.textTone === "light";
  const themeVars = {
    "--accent": siteConfig.accentColor,
    "--fg": isLight ? "#ffffff" : "#0b0b0f",
    "--fg-muted": isLight ? "rgba(255,255,255,0.6)" : "rgba(11,11,15,0.6)",
    "--surface": isLight ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
    "--surface-hover": isLight ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
    "--border": isLight ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
    fontFamily: FONT_FAMILY[siteConfig.font],
    backgroundColor: siteConfig.backgroundImageUrl ? undefined : siteConfig.backgroundColor,
  } as React.CSSProperties;

  return (
    <div className={`relative min-h-screen ${FONT_VARS}`} style={themeVars}>
      {siteConfig.backgroundImageUrl && (
        <div className="fixed inset-0 -z-10">
          <Image
            src={siteConfig.backgroundImageUrl}
            alt=""
            fill
            priority
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: isLight ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.55)" }}
          />
        </div>
      )}

      <main className="min-h-screen flex flex-col items-center px-5 py-12 sm:py-16">
        <div className="w-full max-w-sm flex flex-col items-center gap-6">
          {siteConfig.logoUrl && (
            <div
              className="w-24 h-24 rounded-full overflow-hidden border-2"
              style={{ borderColor: "var(--accent)" }}
            >
              <Image
                src={siteConfig.logoUrl}
                alt={siteConfig.name}
                width={96}
                height={96}
                className="object-cover w-full h-full"
              />
            </div>
          )}

          {(siteConfig.showNameText || siteConfig.tagline) && (
            <div className="text-center text-[var(--fg)]">
              {siteConfig.showNameText && (
                <h1 className="text-2xl font-bold">{siteConfig.name}</h1>
              )}
              {siteConfig.tagline && (
                <p className="text-[var(--fg-muted)] mt-1">{siteConfig.tagline}</p>
              )}
            </div>
          )}

          <div className="w-full flex flex-col gap-3 mt-4">
            {siteConfig.links.map((link) => (
              <LinkButton
                key={link.id}
                link={link}
                buttonStyle={siteConfig.buttonStyle}
                buttonShape={siteConfig.buttonShape}
              />
            ))}
          </div>

          <Footer footer={siteConfig.footer} />

          <div className="flex flex-col items-center gap-1 mt-4">
            <span className="text-[10px] uppercase tracking-wide text-[var(--fg-muted)]">
              Pubblicità
            </span>
            <AdBanner zoneKey={ADSTERRA_BANNER_ZONE_KEY} width={320} height={50} />
          </div>
        </div>
      </main>
    </div>
  );
}
