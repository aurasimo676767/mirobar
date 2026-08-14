export type IconName =
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "maps"
  | "phone"
  | "menu"
  | "website"
  | "link";

export type LinkButton = {
  id: string;
  label: string;
  url: string;
  icon: IconName;
};

export type SiteConfig = {
  name: string;
  tagline?: string;
  logo?: string;
  accentColor: string;
  backgroundColor: string;
  links: LinkButton[];
};

// Modifica solo questo oggetto per personalizzare il sito per un locale diverso.
const siteConfig: SiteConfig = {
  name: "Mirobar",
  tagline: "Cocktail bar · Musica dal vivo",
  logo: undefined, // es. "/logo.png" (metti il file in /public)
  accentColor: "#22c55e",
  backgroundColor: "#0b0b0f",
  links: [
    { id: "menu", label: "Menu del locale", url: "https://example.com/menu.pdf", icon: "menu" },
    { id: "whatsapp", label: "Prenota su WhatsApp", url: "https://wa.me/391234567890", icon: "whatsapp" },
    { id: "instagram", label: "Instagram", url: "https://instagram.com/mirobar", icon: "instagram" },
    { id: "maps", label: "Come raggiungerci", url: "https://maps.google.com/?q=Mirobar", icon: "maps" },
    { id: "phone", label: "Chiamaci", url: "tel:+391234567890", icon: "phone" },
  ],
};

export default siteConfig;
