import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const focusAreas = [
  "AI Agents",
  "Workflow Automation",
  "Voice AI Systems",
  "CRM Integrations",
  "No-Code Automation (n8n, Make, Zapier)",
];

export default function About() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid gap-16 md:grid-cols-2 md:items-center">
        <Reveal>
          <div className="glass relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl p-8">
            <div
              className="absolute inset-0 -z-10 opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 30% 20%, var(--secondary), transparent 60%)",
              }}
            />
            <div className="flex h-full flex-col justify-end">
              <p className="font-display text-2xl font-semibold text-white">
                Muhammad Usman Zaheer
              </p>
              <p className="mt-1 text-sm text-accent">AI Automation Engineer</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["n8n", "OpenAI", "Vapi", "LangChain"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 text-xs text-text-dim"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About"
            title="I build the digital employees behind your operations"
          />
          <Reveal delay={0.1} className="mt-6 space-y-4 text-text-dim">
            <p>
              I&apos;m an AI Automation Engineer focused on building intelligent
              systems that help businesses automate operations, cut manual
              work, and scale efficiently.
            </p>
            <p>
              I specialize in AI agents, workflow automation, voice AI
              systems, CRM integrations, and no-code automation platforms —
              connecting tools like n8n, Make, Zapier, OpenAI, and Vapi into
              systems that actually run the business.
            </p>
            <p className="font-medium text-white">
              The goal is simple: build digital employees that work 24/7, so
              you grow faster with fewer operational bottlenecks.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2">
            {focusAreas.map((f) => (
              <span
                key={f}
                className="glass rounded-full px-4 py-2 text-xs text-text-dim"
              >
                {f}
              </span>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
