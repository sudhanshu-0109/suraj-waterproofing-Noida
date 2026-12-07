type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  headingId?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  headingId,
  align = "center",
  theme = "light",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div className={`${isCenter ? "mx-auto text-center max-w-2xl" : "max-w-2xl"} mb-10 sm:mb-12`}>
      <p
        className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] ${
          isDark ? "text-gold" : "text-tealbrand"
        }`}
      >
        <span
          aria-hidden="true"
          className={`w-5 h-[1.5px] ${isDark ? "bg-gold" : "bg-tealbrand"}`}
        />
        <span>{eyebrow}</span>
      </p>

      <h2
        id={headingId}
        className={`font-display text-[28px] min-[375px]:text-3xl sm:text-4xl lg:text-[42px] font-bold mt-2.5 leading-[1.16] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 text-base sm:text-[17px] leading-relaxed ${
            isDark ? "text-tealbrand-mint/90" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
