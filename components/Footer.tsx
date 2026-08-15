import Icon from "./Icon";
import type { FooterConfig } from "@/config/site.config";

export default function Footer({ footer }: { footer: FooterConfig }) {
  const hasContent =
    footer.address || footer.phone || footer.socialLinks.length > 0 || footer.copyrightText;

  if (!hasContent) return null;

  return (
    <footer className="w-full max-w-sm flex flex-col items-center gap-2 mt-10 pt-6 border-t border-[var(--border)] text-center text-sm text-[var(--fg-muted)]">
      {footer.address && <p>{footer.address}</p>}
      {footer.phone && (
        <a href={`tel:${footer.phone}`} className="text-[var(--fg-muted)]">
          {footer.phone}
        </a>
      )}

      {footer.socialLinks.length > 0 && (
        <div className="flex items-center gap-3 mt-1">
          {footer.socialLinks.map((link) => {
            const isExternal = link.url.startsWith("http");
            return (
              <a
                key={link.id}
                href={link.url}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                title={link.label}
                className="w-9 h-9 grid place-items-center rounded-full bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)]"
              >
                <Icon icon={link.icon} className="w-4 h-4" />
              </a>
            );
          })}
        </div>
      )}

      {footer.copyrightText && (
        <p className="mt-2 text-xs opacity-70">{footer.copyrightText}</p>
      )}
    </footer>
  );
}
