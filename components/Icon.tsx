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
import type { IconName } from "@/config/site.config";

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

export default function Icon({ name, className }: { name: IconName; className?: string }) {
  const Cmp = icons[name] ?? ExternalLink;
  return <Cmp className={className} strokeWidth={2} />;
}
