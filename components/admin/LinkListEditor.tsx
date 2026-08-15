"use client";

import Image from "next/image";
import {
  PRESET_ICON_NAMES,
  type IconName,
  type LinkButtonConfig,
} from "@/config/site.config";

export const ICON_LABELS: Record<IconName, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  maps: "Mappa / Indicazioni",
  phone: "Telefono",
  menu: "Menu / Documento",
  website: "Sito web",
  link: "Link generico",
};

export type LinkDraft = {
  id: string;
  label: string;
  url: string;
  iconKind: "preset" | "custom";
  presetName: IconName;
  customUrl: string; // url già caricato su Blob, se presente
  customPreview?: string; // anteprima locale di un file appena scelto
};

export function toDraft(link: LinkButtonConfig): LinkDraft {
  return {
    id: link.id,
    label: link.label,
    url: link.url,
    iconKind: link.icon.kind,
    presetName: link.icon.kind === "preset" ? link.icon.name : "link",
    customUrl: link.icon.kind === "custom" ? link.icon.url : "",
  };
}

export function newDraft(): LinkDraft {
  return {
    id: crypto.randomUUID(),
    label: "",
    url: "",
    iconKind: "preset",
    presetName: "link",
    customUrl: "",
  };
}

export function draftsToJson(links: LinkDraft[]): string {
  return JSON.stringify(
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
}

export default function LinkListEditor({
  itemLabel,
  links,
  setLinks,
  filePrefix,
  jsonFieldName,
  addLabel,
}: {
  itemLabel: string;
  links: LinkDraft[];
  setLinks: React.Dispatch<React.SetStateAction<LinkDraft[]>>;
  filePrefix: string;
  jsonFieldName: string;
  addLabel: string;
}) {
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

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/40 uppercase tracking-wide">{itemLabel}</span>
        <button
          type="button"
          onClick={() => setLinks((prev) => [...prev, newDraft()])}
          className="text-sm text-[var(--accent)]"
        >
          + {addLabel}
        </button>
      </div>

      <input type="hidden" name={jsonFieldName} value={draftsToJson(links)} />

      <div className="flex flex-col gap-4">
        {links.map((link, index) => (
          <div
            key={link.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/40">
                {itemLabel} {index + 1}
              </span>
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
              placeholder="Testo"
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
                  style={{ colorScheme: "dark" }}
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
                    name={`${filePrefix}-${link.id}`}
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
    </div>
  );
}
