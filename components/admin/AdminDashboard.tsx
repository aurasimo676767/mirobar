"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { saveConfig, logout } from "@/app/admin/actions";
import {
  PRESET_ICON_NAMES,
  type IconName,
  type SiteConfig,
} from "@/config/site.config";

const ICON_LABELS: Record<IconName, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  maps: "Mappa / Indicazioni",
  phone: "Telefono",
  menu: "Menu / Documento",
  website: "Sito web",
  link: "Link generico",
};

type LinkDraft = {
  id: string;
  label: string;
  url: string;
  iconKind: "preset" | "custom";
  presetName: IconName;
  customUrl: string; // url già caricato su Blob, se presente
  customPreview?: string; // anteprima locale di un file appena scelto
};

function toDraft(link: SiteConfig["links"][number]): LinkDraft {
  return {
    id: link.id,
    label: link.label,
    url: link.url,
    iconKind: link.icon.kind,
    presetName: link.icon.kind === "preset" ? link.icon.name : "link",
    customUrl: link.icon.kind === "custom" ? link.icon.url : "",
  };
}

function newDraft(): LinkDraft {
  return {
    id: crypto.randomUUID(),
    label: "",
    url: "",
    iconKind: "preset",
    presetName: "link",
    customUrl: "",
  };
}

export default function AdminDashboard({
  config,
  justSaved,
}: {
  config: SiteConfig;
  justSaved: boolean;
}) {
  const [state, formAction, pending] = useActionState(saveConfig, undefined);

  const [name, setName] = useState(config.name);
  const [tagline, setTagline] = useState(config.tagline ?? "");
  const [showNameText, setShowNameText] = useState(config.showNameText);
  const [accentColor, setAccentColor] = useState(config.accentColor);
  const [backgroundColor, setBackgroundColor] = useState(config.backgroundColor);
  const [logoPreview, setLogoPreview] = useState(config.logoUrl ?? "");
  const [removeLogo, setRemoveLogo] = useState(false);
  const [links, setLinks] = useState<LinkDraft[]>(config.links.map(toDraft));

  function updateLink(id: string, patch: Partial<LinkDraft>) {
    setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  function moveLink(index: number, direction: -1 | 1) {
    setLinks((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function removeLink(id: string) {
    setLinks((prev) => prev.filter((l) => l.id !== id));
  }

  const linksJson = JSON.stringify(
    links.map((l) => ({
      id: l.id,
      label: l.label,
      url: l.url,
      icon:
        l.iconKind === "preset"
          ? { kind: "preset", name: l.presetName }
          : { kind: "custom", url: l.customUrl },
    }))
  );

  return (
    <form action={formAction} className="flex flex-col gap-8 pb-16">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Pannello del locale</h1>
        <button
          formAction={logout}
          type="submit"
          className="text-sm text-white/50 hover:text-white/80"
        >
          Esci
        </button>
      </div>

      {justSaved && (
        <p className="rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] px-4 py-2 text-sm">
          Modifiche salvate.
        </p>
      )}
      {state?.error && (
        <p className="rounded-xl bg-red-500/15 text-red-400 px-4 py-2 text-sm">
          {state.error}
        </p>
      )}

      <section className="flex flex-col gap-4">
        <h2 className="text-white/80 font-medium">Titolo</h2>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Nome del locale
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Sottotitolo (opzionale)
          <input
            name="tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-white/70">
          <input
            type="checkbox"
            name="showNameText"
            checked={showNameText}
            onChange={(e) => setShowNameText(e.target.checked)}
          />
          Mostra il nome come testo (disattiva per mostrare solo il logo)
        </label>

        <div className="flex flex-col gap-2 text-sm text-white/70">
          Logo (opzionale)
          {logoPreview && !removeLogo && (
            <Image
              src={logoPreview}
              alt=""
              width={64}
              height={64}
              className="w-16 h-16 rounded-full object-cover border border-white/10"
              unoptimized
            />
          )}
          <input type="hidden" name="currentLogoUrl" value={config.logoUrl ?? ""} />
          <input
            type="file"
            name="logoFile"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setLogoPreview(URL.createObjectURL(file));
                setRemoveLogo(false);
              }
            }}
            className="text-white/70"
          />
          {config.logoUrl && (
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="removeLogo"
                checked={removeLogo}
                onChange={(e) => setRemoveLogo(e.target.checked)}
              />
              Rimuovi logo
            </label>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-white/80 font-medium">Colori</h2>
        <label className="flex items-center justify-between text-sm text-white/70">
          Colore principale (accento)
          <input
            type="color"
            name="accentColor"
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
          />
        </label>
        <label className="flex items-center justify-between text-sm text-white/70">
          Colore di sfondo
          <input
            type="color"
            name="backgroundColor"
            value={backgroundColor}
            onChange={(e) => setBackgroundColor(e.target.value)}
          />
        </label>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white/80 font-medium">Pulsanti</h2>
          <button
            type="button"
            onClick={() => setLinks((prev) => [...prev, newDraft()])}
            className="text-sm text-[var(--accent)]"
          >
            + Aggiungi pulsante
          </button>
        </div>

        <input type="hidden" name="linksJson" value={linksJson} />

        <div className="flex flex-col gap-4">
          {links.map((link, index) => (
            <div
              key={link.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">Pulsante {index + 1}</span>
                <div className="flex items-center gap-3 text-xs text-white/50">
                  <button
                    type="button"
                    onClick={() => moveLink(index, -1)}
                    disabled={index === 0}
                    className="disabled:opacity-30"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => moveLink(index, 1)}
                    disabled={index === links.length - 1}
                    className="disabled:opacity-30"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => removeLink(link.id)}
                    className="text-red-400"
                  >
                    Rimuovi
                  </button>
                </div>
              </div>

              <input
                value={link.label}
                onChange={(e) => updateLink(link.id, { label: e.target.value })}
                placeholder="Testo del pulsante"
                className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
              />
              <input
                value={link.url}
                onChange={(e) => updateLink(link.id, { url: e.target.value })}
                placeholder="https://... oppure tel:+39... o mailto:..."
                className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
              />

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-4 text-sm text-white/70">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`icon-mode-${link.id}`}
                      checked={link.iconKind === "preset"}
                      onChange={() => updateLink(link.id, { iconKind: "preset" })}
                    />
                    Icona predefinita
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`icon-mode-${link.id}`}
                      checked={link.iconKind === "custom"}
                      onChange={() => updateLink(link.id, { iconKind: "custom" })}
                    />
                    Immagine personalizzata
                  </label>
                </div>

                {link.iconKind === "preset" ? (
                  <select
                    value={link.presetName}
                    onChange={(e) =>
                      updateLink(link.id, { presetName: e.target.value as IconName })
                    }
                    className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
                  >
                    {PRESET_ICON_NAMES.map((iconName) => (
                      <option key={iconName} value={iconName}>
                        {ICON_LABELS[iconName]}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="flex items-center gap-3">
                    {(link.customPreview || link.customUrl) && (
                      <Image
                        src={link.customPreview || link.customUrl}
                        alt=""
                        width={36}
                        height={36}
                        className="w-9 h-9 rounded-full object-cover border border-white/10"
                        unoptimized
                      />
                    )}
                    <input
                      type="file"
                      name={`iconFile-${link.id}`}
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          updateLink(link.id, {
                            customPreview: URL.createObjectURL(file),
                          });
                        }
                      }}
                      className="text-white/70 text-sm"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl px-4 py-4 font-medium bg-[var(--accent)] text-black disabled:opacity-60"
      >
        {pending ? "Salvataggio..." : "Salva modifiche"}
      </button>
    </form>
  );
}
