# mirobar

Template mobile-first stile "Linktree" per locali (bar, ristoranti, ecc.): titolo del locale in alto + pulsanti personalizzabili che aprono link esterni (menu, prenotazioni, social, mappa...).

## Requisiti

- [Node.js](https://nodejs.org) versione LTS (18 o superiore)

## Sviluppo locale

```bash
npm install
npm run dev
```

Apri http://localhost:3000

## Come personalizzare per un nuovo locale

Tutto si modifica in **`config/site.config.ts`**:

```ts
const siteConfig: SiteConfig = {
  name: "Nome del locale",
  tagline: "Sottotitolo breve",
  logo: "/logo.png", // opzionale, metti il file dentro /public
  accentColor: "#22c55e", // colore principale (icone, bordi)
  backgroundColor: "#0b0b0f", // sfondo pagina
  links: [
    { id: "menu", label: "Menu del locale", url: "https://...", icon: "menu" },
    // aggiungi o rimuovi voci qui
  ],
};
```

### Aggiungere/rimuovere un pulsante

Aggiungi o rimuovi un oggetto dall'array `links`. Ogni voce ha:

- `id`: identificatore univoco (qualsiasi stringa)
- `label`: testo del pulsante
- `url`: link esterno (`https://...`), oppure `tel:+39...` per chiamate, `mailto:...` per email
- `icon`: una tra `whatsapp`, `instagram`, `facebook`, `maps`, `phone`, `menu`, `website`, `link`

### Cambiare logo

Metti l'immagine in `public/logo.png` (o altro nome) e imposta `logo: "/logo.png"` nel config.

## Deploy su Vercel

Il repo è già collegato a Vercel: ogni push su `main` fa deploy automatico.

Per un **nuovo cliente/locale**, due opzioni:

1. **Fork del repo** su GitHub + nuovo progetto Vercel puntato al fork → modifichi `config/site.config.ts` nel fork.
2. **Branch dedicato** nello stesso repo + nuovo progetto Vercel puntato a quel branch.

In entrambi i casi il resto del codice (layout, stile, componenti) resta invariato: cambi solo il config.
