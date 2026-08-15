"use server";

import { redirect } from "next/navigation";
import { verifySession, deleteSession } from "@/lib/session";
import { saveSiteConfig, uploadImage } from "@/lib/config-store";
import type {
  ButtonIcon,
  ButtonShape,
  ButtonStyle,
  FontId,
  FooterConfig,
  IconName,
  LinkButtonConfig,
  SiteConfig,
  TextTone,
} from "@/config/site.config";
import {
  BUTTON_SHAPES,
  BUTTON_STYLES,
  FONT_OPTIONS,
  PRESET_ICON_NAMES,
} from "@/config/site.config";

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

function pickValid<T extends string>(value: FormDataEntryValue | null, valid: T[], fallback: T): T {
  const str = String(value ?? "");
  return (valid as string[]).includes(str) ? (str as T) : fallback;
}

/** Risolve la lista di link (pulsanti principali o social del footer), caricando
 * su Blob le eventuali nuove immagini icona. `filePrefix` distingue i due form
 * (es. "icon" per i pulsanti, "social-icon" per il footer) evitando collisioni
 * tra gli id delle due liste nei nomi dei file inviati. */
async function resolveLinks(
  linksRaw: SubmittedLink[],
  formData: FormData,
  filePrefix: string
): Promise<{ links: LinkButtonConfig[] } | { error: string }> {
  const links: LinkButtonConfig[] = [];

  for (const link of linksRaw) {
    const label = link.label?.trim();
    const url = link.url?.trim();
    if (!label || !url) {
      return { error: "Ogni pulsante/social deve avere testo e link." };
    }

    let icon: ButtonIcon;
    if (link.icon.kind === "preset") {
      const presetName = PRESET_ICON_NAMES.includes(link.icon.name as IconName)
        ? (link.icon.name as IconName)
        : "link";
      icon = { kind: "preset", name: presetName };
    } else {
      const file = formData.get(`${filePrefix}-${link.id}`);
      const customIconUrl = hasContent(file)
        ? await uploadImage(file, "icons")
        : link.icon.url;
      if (!customIconUrl) {
        return { error: `Carica un'immagine per "${label}".` };
      }
      icon = { kind: "custom", url: customIconUrl };
    }

    links.push({ id: link.id, label, url, icon });
  }

  return { links };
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
  const textTone = pickValid<TextTone>(formData.get("textTone"), ["light", "dark"], "light");
  const font = pickValid<FontId>(
    formData.get("font"),
    FONT_OPTIONS.map((f) => f.id),
    "inter"
  );
  const buttonStyle = pickValid<ButtonStyle>(
    formData.get("buttonStyle"),
    BUTTON_STYLES.map((b) => b.id),
    "glass"
  );
  const buttonShape = pickValid<ButtonShape>(
    formData.get("buttonShape"),
    BUTTON_SHAPES.map((b) => b.id),
    "rounded"
  );

  let linksRaw: SubmittedLink[];
  let footerSocialRaw: SubmittedLink[];
  try {
    linksRaw = JSON.parse(String(formData.get("linksJson") ?? "[]"));
    footerSocialRaw = JSON.parse(String(formData.get("footerSocialJson") ?? "[]"));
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

    // Immagine di sfondo
    let backgroundImageUrl: string | undefined = formData.get("currentBackgroundImageUrl")
      ? String(formData.get("currentBackgroundImageUrl"))
      : undefined;

    const backgroundImageFile = formData.get("backgroundImageFile");
    if (hasContent(backgroundImageFile)) {
      backgroundImageUrl = await uploadImage(backgroundImageFile, "background");
    } else if (formData.get("removeBackgroundImage") === "on") {
      backgroundImageUrl = undefined;
    }

    // Pulsanti principali
    const linksResult = await resolveLinks(linksRaw, formData, "iconFile");
    if ("error" in linksResult) {
      return { error: linksResult.error };
    }

    // Social del footer
    const footerSocialResult = await resolveLinks(footerSocialRaw, formData, "social-icon");
    if ("error" in footerSocialResult) {
      return { error: footerSocialResult.error };
    }

    const footer: FooterConfig = {
      address: String(formData.get("footerAddress") ?? "").trim() || undefined,
      phone: String(formData.get("footerPhone") ?? "").trim() || undefined,
      copyrightText: String(formData.get("footerCopyright") ?? "").trim() || undefined,
      socialLinks: footerSocialResult.links,
    };

    const config: SiteConfig = {
      name,
      tagline: tagline || undefined,
      showNameText,
      logoUrl,
      accentColor,
      backgroundColor,
      backgroundImageUrl,
      textTone,
      font,
      buttonStyle,
      buttonShape,
      links: linksResult.links,
      footer,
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
