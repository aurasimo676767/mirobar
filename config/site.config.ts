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

export type SiteConfig = {
  name: string;
  tagline?: string;
  showNameText: boolean;
  logoUrl?: string;
  accentColor: string;
  backgroundColor: string;
  links: LinkButtonConfig[];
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
};

export default defaultSiteConfig;
