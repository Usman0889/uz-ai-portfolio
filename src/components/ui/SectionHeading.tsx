import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-6 bg-secondary" />
        {eyebrow}
      </div>
      <h2 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-text-dim">
          {description}
        </p>
      )}
    </Reveal>
  );
}
