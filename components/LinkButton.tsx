import Icon from "./Icon";
import type { LinkButton as LinkButtonType } from "@/config/site.config";

export default function LinkButton({ link }: { link: LinkButtonType }) {
  const isExternal = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="flex items-center gap-3 w-full rounded-2xl px-5 py-4 bg-white/5 hover:bg-white/10 active:scale-[0.98] transition-all border border-white/10 text-white"
    >
      <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
        <Icon name={link.icon} className="w-5 h-5" />
      </span>
      <span className="font-medium">{link.label}</span>
    </a>
  );
}
