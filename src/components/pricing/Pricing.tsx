import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

const tiers = [
  {
    name: "Starter",
    tagline: "Basic automation",
    price: "From $600",
    features: [
      "One automated workflow",
      "Single tool integration",
      "Setup + documentation",
      "2 weeks of support",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    tagline: "AI workflow systems",
    price: "From $1,800",
    features: [
      "Multi-step AI workflows",
      "CRM + calendar + email integration",
      "Voice or chat AI agent",
      "30 days of support",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    tagline: "Custom AI infrastructure",
    price: "Custom",
    features: [
      "Multiple AI agents & systems",
      "Custom integrations & data pipelines",
      "Dedicated architecture review",
      "Ongoing retainer support",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Straightforward packages, scoped to the work"
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div
                className={`relative flex h-full flex-col rounded-2xl p-8 ${
                  t.highlight
                    ? "glass border-secondary/60 shadow-xl shadow-secondary/10"
                    : "border border-line"
                }`}
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-bg">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-white">
                  {t.name}
                </h3>
                <p className="mt-1 text-sm text-text-dim">{t.tagline}</p>
                <p className="mt-6 font-display text-3xl font-semibold text-white">
                  {t.price}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-text-dim">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>

                <MagneticButton
                  href="#contact"
                  variant={t.highlight ? "primary" : "ghost"}
                  className="mt-8 w-full"
                >
                  Get Started
                </MagneticButton>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-text-dim">
          Final pricing depends on scope and integrations — every project starts with a free discovery call.
        </p>
      </Container>
    </section>
  );
}
