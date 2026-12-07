import type { MouseEvent, ReactNode } from "react";
import { track } from "../../lib/analytics";
import { links, type Lead, type MessageLang } from "../../lib/contact";

export type ContactChannel = "whatsapp" | "sms" | "email" | "call";

type ContactButtonProps = {
  channel: ContactChannel;
  lead?: Lead;
  lang?: MessageLang;
  label: string;
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  onAfterClick?: () => void;
};

export function ContactButton({
  channel,
  lead = {},
  lang = "en",
  label,
  className = "",
  icon,
  ariaLabel,
  onClick,
  onAfterClick,
}: ContactButtonProps) {
  const href = channel === "call" ? links.call() : links[channel](lead, lang);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    track("contact_click", { channel, source: lead.source });
    onAfterClick?.();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      aria-label={ariaLabel ?? label}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] font-medium transition-transform duration-150 active:scale-[0.98] ${className}`}
      target={channel === "whatsapp" ? "_blank" : undefined}
      rel={channel === "whatsapp" ? "noopener noreferrer" : undefined}
    >
      {icon}
      {label && <span>{label}</span>}
    </a>
  );
}
