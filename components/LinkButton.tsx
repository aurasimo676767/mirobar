import Icon from "./Icon";
import type { ButtonShape, ButtonStyle, LinkButtonConfig } from "@/config/site.config";

const SHAPE_CLASS: Record<ButtonShape, string> = {
  pill: "rounded-full",
  rounded: "rounded-2xl",
  square: "rounded-md",
};

const STYLE_CLASS: Record<ButtonStyle, string> = {
  glass:
    "bg-[var(--surface)] hover:bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--fg)]",
  solid: "bg-[var(--accent)] text-black hover:brightness-110",
  outline:
    "bg-transparent border-2 border-[var(--accent)] text-[var(--fg)] hover:bg-[var(--surface)]",
};

export default function LinkButton({
  link,
  buttonStyle,
  buttonShape,
}: {
  link: LinkButtonConfig;
  buttonStyle: ButtonStyle;
  buttonShape: ButtonShape;
}) {
  const isExternal = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`flex items-center gap-3 w-full px-5 py-4 active:scale-[0.98] transition-all font-medium ${SHAPE_CLASS[buttonShape]} ${STYLE_CLASS[buttonStyle]}`}
    >
      <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] overflow-hidden">
        <Icon icon={link.icon} className="w-5 h-5" />
      </span>
      <span>{link.label}</span>
    </a>
  );
}
