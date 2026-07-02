import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const caseStudies = [
  {
    client: "Regional Restaurant Group",
    problem:
      "40+ missed calls a week during dinner rush meant lost reservations and frustrated customers.",
    solution:
      "Deployed a voice AI receptionist across all locations, integrated with the existing reservation system.",
    implementation:
      "2-week build: call routing, natural-voice AI, live handoff to staff for edge cases.",
    results: "Missed calls down 92%. Reservations up 31% in the first month.",
    roi: "4.8x return within 90 days",
  },
  {
    client: "Real Estate Brokerage",
    problem:
      "Agents spent hours a week manually qualifying leads before a single real conversation happened.",
    solution:
      "AI qualification agent scoring leads and updating the CRM automatically, with WhatsApp follow-ups.",
    implementation:
      "3-week build: lead scoring model, CRM sync, WhatsApp automation via n8n.",
    results: "18+ hours/week saved across the team. Response time under 2 minutes.",
    roi: "Payback in under 6 weeks",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title="From bottleneck to background process"
          description="A closer look at how two of these systems were built and what they returned."
        />

        <div className="mt-14 space-y-6">
          {caseStudies.map((c, i) => (
            <Reveal key={c.client} delay={i * 0.1}>
              <div className="glass grid gap-6 rounded-2xl p-7 md:grid-cols-[1.2fr_2fr] md:p-9">
                <div>
                  <p className="text-xs uppercase tracking-wider text-secondary">
                    Client
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">
                    {c.client}
                  </h3>
                  <p className="mt-4 rounded-lg bg-white/5 px-3 py-2 text-sm font-medium text-accent">
                    {c.roi}
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-dim">
                      Problem
                    </p>
                    <p className="mt-1 text-sm text-text-dim">{c.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-dim">
                      Solution
                    </p>
                    <p className="mt-1 text-sm text-text-dim">{c.solution}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-dim">
                      Implementation
                    </p>
                    <p className="mt-1 text-sm text-text-dim">{c.implementation}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-dim">
                      Results
                    </p>
                    <p className="mt-1 text-sm text-white/90">{c.results}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
