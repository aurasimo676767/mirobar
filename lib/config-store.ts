import "server-only";
import { list, put, del } from "@vercel/blob";
import { defaultSiteConfig, type SiteConfig } from "@/config/site.config";

// NB: ogni salvataggio scrive un file NUOVO (prefisso + timestamp) invece di
// sovrascrivere sempre lo stesso path. Vercel Blob mette di default una cache
// CDN di un mese sui blob pubblici: sovrascrivere lo stesso URL causava letture
// incoerenti (nodi edge diversi con versioni diverse in cache, "reset" casuali
// a salvataggi precedenti). Un URL nuovo ad ogni save evita del tutto il
// problema; il file vecchio viene cancellato subito dopo per non accumulare.
const CONFIG_PREFIX = "config/site-config";

type ConfigBlobRef = { url: string; uploadedAt: Date };

async function findLatestConfigBlob(): Promise<ConfigBlobRef | undefined> {
  const { blobs } = await list({ prefix: CONFIG_PREFIX });
  if (blobs.length === 0) return undefined;
  return blobs.reduce((latest, b) =>
    b.uploadedAt > latest.uploadedAt ? b : latest
  );
}

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const latest = await findLatestConfigBlob();
    if (!latest) return defaultSiteConfig;

    const res = await fetch(latest.url, { cache: "no-store" });
    if (!res.ok) return defaultSiteConfig;

    const saved = (await res.json()) as Partial<SiteConfig>;
    return { ...defaultSiteConfig, ...saved };
  } catch {
    // Nessuno storage Blob collegato (es. sviluppo locale) o rete non disponibile:
    // il sito resta comunque utilizzabile con i dati di default.
    return defaultSiteConfig;
  }
}

export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  const previous = await findLatestConfigBlob().catch(() => undefined);

  await put(`${CONFIG_PREFIX}-${Date.now()}.json`, JSON.stringify(config, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: true,
  });

  if (previous) {
    // Pulizia best-effort: se fallisce non blocca il salvataggio appena fatto.
    await del(previous.url).catch(() => {});
  }
}

export async function uploadImage(
  file: File,
  folder: "logo" | "icons" | "background"
): Promise<string> {
  const blob = await put(`uploads/${folder}/${file.name}`, file, {
    access: "public",
    addRandomSuffix: true,
  });
  return blob.url;
}
