"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { saveConfig, logout } from "@/app/admin/actions";
import {
  BUTTON_SHAPES,
  BUTTON_STYLES,
  FONT_OPTIONS,
  type ButtonShape,
  type ButtonStyle,
  type FontId,
  type SiteConfig,
  type TextTone,
} from "@/config/site.config";
import LinkListEditor, { toDraft, type LinkDraft } from "./LinkListEditor";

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
  const [textTone, setTextTone] = useState<TextTone>(config.textTone);
  const [font, setFont] = useState<FontId>(config.font);
  const [buttonStyle, setButtonStyle] = useState<ButtonStyle>(config.buttonStyle);
  const [buttonShape, setButtonShape] = useState<ButtonShape>(config.buttonShape);

  const [logoPreview, setLogoPreview] = useState(config.logoUrl ?? "");
  const [removeLogo, setRemoveLogo] = useState(false);

  const [bgImagePreview, setBgImagePreview] = useState(config.backgroundImageUrl ?? "");
  const [removeBgImage, setRemoveBgImage] = useState(false);

  const [links, setLinks] = useState<LinkDraft[]>(config.links.map(toDraft));

  const [footerAddress, setFooterAddress] = useState(config.footer.address ?? "");
  const [footerPhone, setFooterPhone] = useState(config.footer.phone ?? "");
  const [footerCopyright, setFooterCopyright] = useState(config.footer.copyrightText ?? "");
  const [socialLinks, setSocialLinks] = useState<LinkDraft[]>(
    config.footer.socialLinks.map(toDraft)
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
        <p className="rounded-xl bg-red-500/15 text-red-400 px-4 py-2 text-sm break-words">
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
        <h2 className="text-white/80 font-medium">Aspetto</h2>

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

        <div className="flex flex-col gap-2 text-sm text-white/70">
          Immagine di sfondo (opzionale, sostituisce il colore)
          {bgImagePreview && !removeBgImage && (
            <Image
              src={bgImagePreview}
              alt=""
              width={200}
              height={100}
              className="w-full h-24 rounded-xl object-cover border border-white/10"
              unoptimized
            />
          )}
          <input
            type="hidden"
            name="currentBackgroundImageUrl"
            value={config.backgroundImageUrl ?? ""}
          />
          <input
            type="file"
            name="backgroundImageFile"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setBgImagePreview(URL.createObjectURL(file));
                setRemoveBgImage(false);
              }
            }}
            className="text-white/70"
          />
          {config.backgroundImageUrl && (
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="removeBackgroundImage"
                checked={removeBgImage}
                onChange={(e) => setRemoveBgImage(e.target.checked)}
              />
              Rimuovi immagine di sfondo
            </label>
          )}
        </div>

        <div className="flex flex-col gap-1 text-sm text-white/70">
          Colore del testo
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="textTone"
                value="light"
                checked={textTone === "light"}
                onChange={() => setTextTone("light")}
              />
              Chiaro (per sfondi scuri)
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="textTone"
                value="dark"
                checked={textTone === "dark"}
                onChange={() => setTextTone("dark")}
              />
              Scuro (per sfondi chiari)
            </label>
          </div>
        </div>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Carattere (font)
          <select
            name="font"
            value={font}
            onChange={(e) => setFont(e.target.value as FontId)}
            style={{ colorScheme: "dark" }}
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Stile dei pulsanti
          <select
            name="buttonStyle"
            value={buttonStyle}
            onChange={(e) => setButtonStyle(e.target.value as ButtonStyle)}
            style={{ colorScheme: "dark" }}
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          >
            {BUTTON_STYLES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Forma dei pulsanti
          <select
            name="buttonShape"
            value={buttonShape}
            onChange={(e) => setButtonShape(e.target.value as ButtonShape)}
            style={{ colorScheme: "dark" }}
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          >
            {BUTTON_SHAPES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section>
        <LinkListEditor
          itemLabel="Pulsante"
          links={links}
          setLinks={setLinks}
          filePrefix="iconFile"
          jsonFieldName="linksJson"
          addLabel="Aggiungi pulsante"
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-white/80 font-medium">Footer (indirizzo, telefono, social)</h2>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Indirizzo (opzionale)
          <input
            name="footerAddress"
            value={footerAddress}
            onChange={(e) => setFooterAddress(e.target.value)}
            placeholder="Via Roma 1, Milano"
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Telefono (opzionale)
          <input
            name="footerPhone"
            value={footerPhone}
            onChange={(e) => setFooterPhone(e.target.value)}
            placeholder="+39 123 456 7890"
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-white/70">
          Testo copyright (opzionale)
          <input
            name="footerCopyright"
            value={footerCopyright}
            onChange={(e) => setFooterCopyright(e.target.value)}
            placeholder="© 2026 Mirobar"
            className="rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white"
          />
        </label>

        <LinkListEditor
          itemLabel="Social"
          links={socialLinks}
          setLinks={setSocialLinks}
          filePrefix="social-icon"
          jsonFieldName="footerSocialJson"
          addLabel="Aggiungi social"
        />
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
