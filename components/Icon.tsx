import {
  MessageCircle,
  Instagram,
  Facebook,
  MapPin,
  Phone,
  FileText,
  Globe,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import type { ButtonIcon, IconName } from "@/config/site.config";

const icons: Record<IconName, LucideIcon> = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  facebook: Facebook,
  maps: MapPin,
  phone: Phone,
  menu: FileText,
  website: Globe,
  link: ExternalLink,
};

export default function Icon({
  icon,
  className,
}: {
  icon: ButtonIcon;
  className?: string;
}) {
  if (icon.kind === "custom") {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={icon.url}
        alt=""
        className={`${className ?? ""} object-cover rounded-full`}
      />
    );
  }

  const Cmp = icons[icon.name] ?? ExternalLink;
  return <Cmp className={className} strokeWidth={2} />;
}
