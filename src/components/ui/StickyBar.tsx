import { MessageCircle, MessageSquareText, Phone } from "lucide-react";
import type { Lead } from "../../lib/contact";
import { ContactButton } from "./ContactButton";

type StickyBarProps = {
  onOpenSheet: () => void;
  lead?: Lead;
};

export function StickyBar({ onOpenSheet, lead }: StickyBarProps) {
  const fabLead: Lead = lead ?? { source: "floating-fab" };
  const barLead: Lead = lead ?? { source: "sticky-bar" };

  return (
    <>
      {/* Desktop circular WhatsApp FAB matching reference video */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <ContactButton
          channel="whatsapp"
          lead={fabLead}
          label=""
          ariaLabel="Chat on WhatsApp"
          icon={<MessageCircle className="w-7 h-7" />}
          className="w-14 h-14 min-h-[56px] rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white shadow-lg hover:scale-105 transition-transform"
        />
      </div>

      {/* Mobile sticky bottom bar */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-ink/10 px-2 min-[360px]:px-3 pt-2 pb-safe shadow-card"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-3 gap-1.5 min-[360px]:gap-2 max-w-md mx-auto">
          <ContactButton
            channel="call"
            lead={barLead}
            label="Call"
            icon={<Phone className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 shrink-0" />}
            className="rounded-xl bg-tealbrand-mint border border-tealbrand/25 text-ink text-[11px] min-[360px]:text-xs sm:text-sm font-semibold px-1.5 min-[360px]:px-2 !gap-1.5"
          />
          <ContactButton
            channel="whatsapp"
            lead={barLead}
            label="WhatsApp"
            icon={<MessageCircle className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 shrink-0" />}
            className="rounded-xl ref-gold-gradient text-ink text-[11px] min-[360px]:text-xs sm:text-sm font-semibold px-1.5 min-[360px]:px-2 shadow-gold !gap-1.5"
          />
          <button
            type="button"
            onClick={onOpenSheet}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-tealbrand text-white text-[11px] min-[360px]:text-xs sm:text-sm font-semibold px-1.5 min-[360px]:px-2"
          >
            <MessageSquareText className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 shrink-0" />
            <span>Message</span>
          </button>
        </div>
      </div>
    </>
  );
}
