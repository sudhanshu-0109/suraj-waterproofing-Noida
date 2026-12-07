import { useEffect, useRef } from "react";
import { Mail, MessageCircle, MessageSquare, Phone, X } from "lucide-react";
import { SITE } from "../../data/site";
import type { Lead } from "../../lib/contact";
import { ContactButton } from "./ContactButton";

type ContactSheetProps = {
  open: boolean;
  onClose: () => void;
  lead?: Lead;
};

export function ContactSheet({
  open,
  onClose,
  lead = { source: "contact-sheet" },
}: ContactSheetProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/65 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 pb-safe border border-ink/10 shadow-card-hover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-tealbrand font-bold">
              Direct Enquiry
            </p>
            <h3 id="contact-sheet-title" className="text-xl font-bold text-ink mt-1">
              Message {SITE.name}
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              Choose your preferred app. Your message opens pre-filled so you just tap Send.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close contact options"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/10 text-ink-muted hover:text-ink hover:bg-tealbrand-ice"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid gap-3">
          <ContactButton
            channel="whatsapp"
            lead={lead}
            label="WhatsApp Enquiry (Recommended)"
            icon={<MessageCircle className="w-5 h-5" />}
            className="w-full rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold px-4 py-3 shadow-gold"
            onAfterClick={onClose}
          />
          <ContactButton
            channel="call"
            lead={lead}
            label={`Call ${SITE.phoneDisplay}`}
            icon={<Phone className="w-5 h-5" />}
            className="w-full rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-semibold px-4 py-3 shadow-teal"
            onAfterClick={onClose}
          />
          <div className="grid grid-cols-2 gap-3">
            <ContactButton
              channel="sms"
              lead={lead}
              label="Send SMS"
              icon={<MessageSquare className="w-4 h-4" />}
              className="rounded-xl bg-tealbrand-ice hover:bg-tealbrand-mint border border-tealbrand/20 text-ink font-medium px-3 py-3 text-sm"
              onAfterClick={onClose}
            />
            <ContactButton
              channel="email"
              lead={lead}
              label="Send Email"
              icon={<Mail className="w-4 h-4" />}
              className="rounded-xl bg-tealbrand-ice hover:bg-tealbrand-mint border border-tealbrand/20 text-ink font-medium px-3 py-3 text-sm"
              onAfterClick={onClose}
            />
          </div>
        </div>

        <p className="text-xs text-ink-muted mt-4 text-center">
          Tip: Share 2–3 photos of the dampness or leakage on WhatsApp for faster diagnosis.
        </p>
      </div>
    </div>
  );
}
