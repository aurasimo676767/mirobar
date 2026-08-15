import "server-only";
import { list, put } from "@vercel/blob";
import { defaultSiteConfig, type SiteConfig } from "@/config/site.config";

const CONFIG_PATHNAME = "config/site-config.json";

async function findConfigBlobUrl(): Promise<string | undefined> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return undefined;
  const { blobs } = await list({ prefix: CONFIG_PATHNAME, limit: 1 });
  return blobs[0]?.url;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const url = await findConfigBlobUrl();
    if (!url) return defaultSiteConfig;

    const res = await fetch(url, { cache: "no-store" });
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
  await put(CONFIG_PATHNAME, JSON.stringify(config, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function uploadImage(
  file: File,
  folder: "logo" | "icons"
): Promise<string> {
  const blob = await put(`uploads/${folder}/${file.name}`, file, {
    access: "public",
    addRandomSuffix: true,
  });
  return blob.url;
}
