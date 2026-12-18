import { type MouseEvent, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
} from "lucide-react";
import { AREAS } from "../../data/areas";
import { SITE } from "../../data/site";
import { track } from "../../lib/analytics";
import { buildMessage, type Lead, type MessageLang } from "../../lib/contact";
import { ContactButton, type ContactChannel } from "../ui/ContactButton";
import { SectionHeader } from "../ui/SectionHeader";

const PROBLEM_CHIPS = [
  { id: "terrace", label: "Terrace", service: "Terrace & roof waterproofing" },
  { id: "bathroom", label: "Bathroom", service: "Bathroom & toilet waterproofing" },
  { id: "basement", label: "Basement", service: "Basement waterproofing" },
  { id: "water-tank", label: "Water tank", service: "Water tank waterproofing" },
  { id: "industrial", label: "Industrial", service: "Industrial & commercial waterproofing" },
  { id: "other", label: "Other", service: "General seepage / dampness inspection" },
] as const;

const PROPERTY_CHIPS = ["Flat", "House", "Shop/Office", "Factory"] as const;

export function Contact() {
  const localityInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("");
  const [problemId, setProblemId] = useState<string>("terrace");
  const [property, setProperty] = useState<string>("House");
  const [note, setNote] = useState("");
  const [lang, setLang] = useState<MessageLang>("en");
  const [localityError, setLocalityError] = useState(false);
  const [sentTip, setSentTip] = useState(false);

  const selectedProblem = PROBLEM_CHIPS.find((p) => p.id === problemId) ?? PROBLEM_CHIPS[0];

  const cleanPhone = phone.replace(/\D/g, "");
  const phoneInvalid = cleanPhone.length > 0 && cleanPhone.length !== 10;

  const lead: Lead = useMemo(
    () => ({
      name: name.trim() || undefined,
      phone: cleanPhone.length === 10 ? cleanPhone : undefined,
      locality: locality.trim() || undefined,
      service: selectedProblem.service,
      property,
      note: note.trim() || undefined,
      source: "contact-form",
    }),
    [name, cleanPhone, locality, selectedProblem.service, property, note]
  );

  const previewText = useMemo(() => buildMessage(lead, lang), [lead, lang]);

  const handleLangChange = (nextLang: MessageLang) => {
    setLang(nextLang);
    track("form_preview", { lang: nextLang, service: selectedProblem.service });
  };

  const handleChannelClick = (channel: ContactChannel) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (channel !== "call" && !locality.trim()) {
      e.preventDefault();
      setLocalityError(true);
      localityInputRef.current?.focus();
      return;
    }

    if (phoneInvalid && channel !== "call") {
      e.preventDefault();
      return;
    }

    setLocalityError(false);
    setSentTip(true);
    track("form_submit_intent", { channel, service: selectedProblem.service });
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-20 ref-teal-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="contact-heading"
          theme="dark"
          eyebrow="Book an Inspection"
          title="Book a Waterproofing Site Inspection in Noida"
          subtitle="Book an on-site waterproofing inspection in Khora, Noida, or nearby Delhi NCR—or customize your pre-filled enquiry message below."
        />

        {/* Quick pre-footer CTA buttons matching reference video frame 13 */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <ContactButton
            channel="whatsapp"
            lead={{ source: "contact-banner" }}
            label="Book Inspection on WhatsApp"
            icon={<MessageCircle className="w-4 h-4" />}
            className="rounded-full ref-gold-gradient hover:brightness-105 text-ink font-semibold px-6 py-3 shadow-gold text-sm"
          />
          <ContactButton
            channel="call"
            lead={{ source: "contact-banner" }}
            label={`Call ${SITE.phoneDisplay}`}
            icon={<Phone className="w-4 h-4" />}
            className="rounded-full border border-white/35 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 text-sm"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Smart Enquiry Form on clean white card */}
          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            className="lg:col-span-7 ref-card rounded-3xl p-6 sm:p-8 space-y-5 bg-white"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enquiry-name" className="block text-xs font-semibold text-ink mb-1.5">
                  Name <span className="text-ink-muted font-normal">(optional)</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ravi"
                  className="w-full min-h-[44px] rounded-xl bg-tealbrand-ice/60 border border-ink/15 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-tealbrand focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-ink mb-1.5">
                  Phone <span className="text-ink-muted font-normal">(optional, 10 digits)</span>
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="10-digit mobile number"
                  aria-invalid={phoneInvalid}
                  className={`w-full min-h-[44px] rounded-xl bg-tealbrand-ice/60 border px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none ${
                    phoneInvalid ? "border-red-500" : "border-ink/15 focus:border-tealbrand"
                  }`}
                />
                {phoneInvalid && (
                  <p className="text-xs text-red-700 mt-1 font-medium" role="alert">
                    Enter all 10 digits or leave blank (you will send from your own phone).
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="enquiry-locality" className="block text-xs font-semibold text-ink mb-1.5">
                Locality or Pincode <span className="text-red-700">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-tealbrand absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={localityInputRef}
                  id="enquiry-locality"
                  type="text"
                  list="ncr-locality-list"
                  required
                  value={locality}
                  onChange={(e) => {
                    setLocality(e.target.value);
                    if (e.target.value.trim()) setLocalityError(false);
                  }}
                  placeholder="e.g. Khora Village, Noida Sector 62, Indirapuram, or 201309"
                  aria-invalid={localityError}
                  className={`w-full min-h-[44px] rounded-xl bg-tealbrand-ice/60 border pl-10 pr-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none ${
                    localityError ? "border-red-500" : "border-ink/15 focus:border-tealbrand"
                  }`}
                />
                <datalist id="ncr-locality-list">
                  {AREAS.map((area) => (
                    <option key={area.id} value={area.name} />
                  ))}
                </datalist>
              </div>
              {localityError && (
                <p className="text-xs text-red-700 mt-1 font-medium" role="alert">
                  Please enter your Delhi NCR locality or pincode before sending a message.
                </p>
              )}
            </div>

            <div>
              <span className="block text-xs font-semibold text-ink mb-2">Problem Type</span>
              <div className="flex flex-wrap gap-2">
                {PROBLEM_CHIPS.map((chip) => {
                  const selected = problemId === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setProblemId(chip.id)}
                      aria-pressed={selected}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                        selected
                          ? "bg-tealbrand text-white shadow-teal"
                          : "bg-tealbrand-ice border border-ink/10 text-ink hover:bg-tealbrand-mint"
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-ink mb-2">Property Type</span>
              <div className="flex flex-wrap gap-2">
                {PROPERTY_CHIPS.map((prop) => {
                  const selected = property === prop;
                  return (
                    <button
                      key={prop}
                      type="button"
                      onClick={() => setProperty(prop)}
                      aria-pressed={selected}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                        selected
                          ? "bg-ink text-white"
                          : "bg-cream border border-ink/10 text-ink hover:bg-tealbrand-ice"
                      }`}
                    >
                      {prop}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="enquiry-note" className="text-xs font-semibold text-ink">
                  Short Details <span className="text-ink-muted font-normal">(optional)</span>
                </label>
                <span className="text-[11px] font-mono text-ink-muted">{note.length}/200</span>
              </div>
              <textarea
                id="enquiry-note"
                rows={2}
                maxLength={200}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Ceiling dampness near bathroom shaft for 2 months"
                className="w-full rounded-xl bg-tealbrand-ice/60 border border-ink/15 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-tealbrand focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <ContactButton
                  channel="whatsapp"
                  lead={lead}
                  lang={lang}
                  label="Send on WhatsApp"
                  icon={<MessageCircle className="w-5 h-5" />}
                  onClick={handleChannelClick("whatsapp")}
                  className="w-full rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold px-5 py-3.5 shadow-gold text-sm sm:text-base"
                />
                <ContactButton
                  channel="call"
                  lead={lead}
                  label="Call Directly"
                  icon={<Phone className="w-4 h-4" />}
                  onClick={handleChannelClick("call")}
                  className="w-full rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-semibold px-5 py-3.5 shadow-teal text-sm sm:text-base"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ContactButton
                  channel="sms"
                  lead={lead}
                  lang={lang}
                  label="Send SMS"
                  icon={<MessageSquare className="w-4 h-4" />}
                  onClick={handleChannelClick("sms")}
                  className="rounded-xl bg-tealbrand-ice hover:bg-tealbrand-mint border border-ink/15 text-ink font-semibold px-4 py-3 text-sm"
                />
                <ContactButton
                  channel="email"
                  lead={lead}
                  lang={lang}
                  label="Send Email"
                  icon={<Mail className="w-4 h-4" />}
                  onClick={handleChannelClick("email")}
                  className="rounded-xl bg-tealbrand-ice hover:bg-tealbrand-mint border border-ink/15 text-ink font-semibold px-4 py-3 text-sm"
                />
              </div>
            </div>

            {sentTip && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl bg-tealbrand-ice border border-tealbrand/30 p-3.5 text-xs text-ink"
              >
                <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                <span>
                  Your message app should now open with the enquiry pre-filled. Please attach 2–3
                  photos of the seepage area on WhatsApp if available.
                </span>
              </div>
            )}
          </form>

          {/* Live Message Preview + Business Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="ref-card rounded-3xl p-6 sm:p-7 space-y-4 bg-white">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-tealbrand">
                  Live Message Preview
                </h3>

                <div
                  className="inline-flex rounded-xl bg-tealbrand-ice border border-ink/10 p-1"
                  role="group"
                  aria-label="Message language"
                >
                  <button
                    type="button"
                    onClick={() => handleLangChange("en")}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      lang === "en" ? "bg-tealbrand text-white" : "text-ink-muted"
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLangChange("hi")}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      lang === "hi" ? "bg-tealbrand text-white" : "text-ink-muted"
                    }`}
                  >
                    Hinglish
                  </button>
                </div>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-ink bg-cream border border-ink/10 rounded-2xl p-4 leading-relaxed">
                {previewText}
              </pre>
            </div>

            <aside className="ref-card rounded-3xl p-6 sm:p-7 space-y-3.5 bg-white">
              <h3 className="text-lg font-bold text-ink">{SITE.name}</h3>
              <address className="not-italic space-y-2.5 text-sm text-ink-muted">
                <p>
                  Address: <strong className="text-ink">{SITE.fullAddress}</strong>
                </p>
                <p className="text-xs">
                  Core Service Hub: <span className="font-semibold text-ink">{SITE.primaryLocation}</span> (~20 km radius)
                </p>
                <div className="space-y-1.5 text-sm text-ink pt-0.5">
                  <p>
                    Phone / WhatsApp:{" "}
                    <a href={`tel:${SITE.phone}`} className="text-tealbrand hover:underline font-bold">
                      {SITE.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-tealbrand hover:underline font-bold break-all"
                    >
                      {SITE.email}
                    </a>
                  </p>
                  {SITE.googleProfileUrl && (
                    <p>
                      <a
                        href={SITE.googleProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-tealbrand hover:text-tealbrand-dark underline decoration-tealbrand/35 underline-offset-2 font-semibold"
                      >
                        <span>View Google Business Profile</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </p>
                  )}
                </div>
              </address>
              <div className="flex items-start gap-2.5 text-sm text-ink-muted pt-1">
                <Clock className="w-4 h-4 text-tealbrand mt-0.5 shrink-0" aria-hidden="true" />
                <span>{SITE.hours}</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
