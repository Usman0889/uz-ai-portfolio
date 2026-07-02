import { Zap, Target, TrendingUp, Layers, Code2, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  { icon: Zap, title: "Fast Delivery", desc: "Working systems in weeks, not quarters." },
  { icon: Target, title: "Business-Focused AI", desc: "Built around your operations, not the tech." },
  { icon: TrendingUp, title: "ROI-Driven Systems", desc: "Every automation is measured against hours or revenue saved." },
  { icon: Layers, title: "Scalable Automations", desc: "Systems that hold up as your volume grows." },
  { icon: Code2, title: "Clean Architecture", desc: "Documented, maintainable, and easy to hand off." },
  { icon: Clock, title: "24/7 Support", desc: "Monitoring and fixes when something needs attention." },
];

export default function WhyChooseMe() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why work with me"
          title="Built to run without babysitting"
          align="center"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal key={r.title} delay={(i % 3) * 0.08}>
                <div className="rounded-2xl border border-line p-6 text-center transition-colors hover:border-secondary/60">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-accent">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-dim">{r.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
