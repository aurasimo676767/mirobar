"use server";

import { redirect } from "next/navigation";
import { verifySession, deleteSession } from "@/lib/session";
import { saveSiteConfig, uploadImage } from "@/lib/config-store";
import type {
  ButtonIcon,
  IconName,
  LinkButtonConfig,
  SiteConfig,
} from "@/config/site.config";
import { PRESET_ICON_NAMES } from "@/config/site.config";

export type SaveConfigState = { error?: string } | undefined;

type SubmittedLink = {
  id: string;
  label: string;
  url: string;
  icon:
    | { kind: "preset"; name: string }
    | { kind: "custom"; url: string };
};

function hasContent(file: FormDataEntryValue | null): file is File {
  return file instanceof File && file.size > 0;
}

export async function saveConfig(
  _prevState: SaveConfigState,
  formData: FormData
): Promise<SaveConfigState> {
  if (!(await verifySession())) {
    redirect("/admin/login");
  }

  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    return { error: "Il titolo non può essere vuoto." };
  }

  const tagline = String(formData.get("tagline") ?? "").trim();
  const showNameText = formData.get("showNameText") === "on";
  const accentColor = String(formData.get("accentColor") ?? "#22c55e");
  const backgroundColor = String(formData.get("backgroundColor") ?? "#0b0b0f");

  let linksRaw: SubmittedLink[];
  try {
    linksRaw = JSON.parse(String(formData.get("linksJson") ?? "[]"));
  } catch {
    return { error: "Dati dei pulsanti non validi." };
  }

  if (linksRaw.length === 0) {
    return { error: "Aggiungi almeno un pulsante." };
  }

  try {
    // Logo
    let logoUrl: string | undefined = formData.get("currentLogoUrl")
      ? String(formData.get("currentLogoUrl"))
      : undefined;

    const logoFile = formData.get("logoFile");
    if (hasContent(logoFile)) {
      logoUrl = await uploadImage(logoFile, "logo");
    } else if (formData.get("removeLogo") === "on") {
      logoUrl = undefined;
    }

    // Pulsanti (incluse eventuali nuove immagini icona)
    const links: LinkButtonConfig[] = [];
    for (const link of linksRaw) {
      const label = link.label?.trim();
      const url = link.url?.trim();
      if (!label || !url) {
        return { error: "Ogni pulsante deve avere testo e link." };
      }

      let icon: ButtonIcon;
      if (link.icon.kind === "preset") {
        const presetName = PRESET_ICON_NAMES.includes(link.icon.name as IconName)
          ? (link.icon.name as IconName)
          : "link";
        icon = { kind: "preset", name: presetName };
      } else {
        const file = formData.get(`iconFile-${link.id}`);
        const customIconUrl = hasContent(file)
          ? await uploadImage(file, "icons")
          : link.icon.url;
        if (!customIconUrl) {
          return { error: `Carica un'immagine per il pulsante "${label}".` };
        }
        icon = { kind: "custom", url: customIconUrl };
      }

      links.push({ id: link.id, label, url, icon });
    }

    const config: SiteConfig = {
      name,
      tagline: tagline || undefined,
      showNameText,
      logoUrl,
      accentColor,
      backgroundColor,
      links,
    };

    await saveSiteConfig(config);
  } catch (err) {
    // Il dettaglio finisce nei Runtime Logs di Vercel; in dashboard mostriamo
    // anche il messaggio grezzo per poter diagnosticare senza dover aprire i log.
    console.error("saveConfig: salvataggio su Blob fallito:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return {
      error: `Impossibile salvare (storage Blob non raggiungibile o token non valido). Dettaglio: ${detail}`,
    };
  }

  redirect("/admin?saved=1");
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect("/admin/login");
}
