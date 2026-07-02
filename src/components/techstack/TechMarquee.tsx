const techs = [
  "OpenAI",
  "n8n",
  "Make",
  "Zapier",
  "LangChain",
  "Vapi",
  "ElevenLabs",
  "Supabase",
  "Firebase",
  "Next.js",
  "React",
  "Node.js",
];

export default function TechMarquee() {
  const loop = [...techs, ...techs];
  return (
    <section className="border-y border-line py-10">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
        <div className="animate-marquee flex w-max gap-16">
          {loop.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="font-display text-lg font-medium text-text-dim/70 transition-colors hover:text-accent"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
