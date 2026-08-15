export type IconName =
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "maps"
  | "phone"
  | "menu"
  | "website"
  | "link";

export const PRESET_ICON_NAMES: IconName[] = [
  "whatsapp",
  "instagram",
  "facebook",
  "maps",
  "phone",
  "menu",
  "website",
  "link",
];

export type ButtonIcon =
  | { kind: "preset"; name: IconName }
  | { kind: "custom"; url: string };

export type LinkButtonConfig = {
  id: string;
  label: string;
  url: string;
  icon: ButtonIcon;
};

export type TextTone = "light" | "dark";

export type ButtonStyle = "glass" | "solid" | "outline";
export const BUTTON_STYLES: { id: ButtonStyle; label: string }[] = [
  { id: "glass", label: "Vetro (sfumato, effetto attuale)" },
  { id: "solid", label: "Pieno (colore accento)" },
  { id: "outline", label: "Contornato" },
];

export type ButtonShape = "pill" | "rounded" | "square";
export const BUTTON_SHAPES: { id: ButtonShape; label: string }[] = [
  { id: "pill", label: "Pillola (bordi tondi)" },
  { id: "rounded", label: "Arrotondato" },
  { id: "square", label: "Squadrato" },
];

export type FontId = "inter" | "poppins" | "playfair" | "jetbrains-mono" | "lora";
export const FONT_OPTIONS: { id: FontId; label: string }[] = [
  { id: "inter", label: "Inter — moderno e pulito" },
  { id: "poppins", label: "Poppins — arrotondato e amichevole" },
  { id: "playfair", label: "Playfair Display — elegante, serif" },
  { id: "jetbrains-mono", label: "JetBrains Mono — tecnico" },
  { id: "lora", label: "Lora — classico, serif" },
];

export type FooterConfig = {
  address?: string;
  phone?: string;
  copyrightText?: string;
  socialLinks: LinkButtonConfig[];
};

export type SiteConfig = {
  name: string;
  tagline?: string;
  showNameText: boolean;
  logoUrl?: string;
  accentColor: string;
  backgroundColor: string;
  backgroundImageUrl?: string;
  textTone: TextTone;
  font: FontId;
  buttonStyle: ButtonStyle;
  buttonShape: ButtonShape;
  links: LinkButtonConfig[];
  footer: FooterConfig;
};

// Dati di partenza: usati finché nessuno ha ancora salvato nulla da /admin
// (primo avvio, o sviluppo locale senza uno storage Blob collegato).
export const defaultSiteConfig: SiteConfig = {
  name: "Mirobar",
  tagline: "Cocktail bar · Musica dal vivo",
  showNameText: true,
  logoUrl: undefined,
  accentColor: "#22c55e",
  backgroundColor: "#0b0b0f",
  backgroundImageUrl: undefined,
  textTone: "light",
  font: "inter",
  buttonStyle: "glass",
  buttonShape: "rounded",
  links: [
    {
      id: "menu",
      label: "Menu del locale",
      url: "https://example.com/menu.pdf",
      icon: { kind: "preset", name: "menu" },
    },
    {
      id: "whatsapp",
      label: "Prenota su WhatsApp",
      url: "https://wa.me/391234567890",
      icon: { kind: "preset", name: "whatsapp" },
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://instagram.com/mirobar",
      icon: { kind: "preset", name: "instagram" },
    },
    {
      id: "maps",
      label: "Come raggiungerci",
      url: "https://maps.google.com/?q=Mirobar",
      icon: { kind: "preset", name: "maps" },
    },
    {
      id: "phone",
      label: "Chiamaci",
      url: "tel:+391234567890",
      icon: { kind: "preset", name: "phone" },
    },
  ],
  footer: {
    address: undefined,
    phone: undefined,
    copyrightText: undefined,
    socialLinks: [],
  },
};

export default defaultSiteConfig;
