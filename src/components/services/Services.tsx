import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Systems that replace repetitive operations"
          description="Every engagement starts with the workflow, not the tool. Here's what I typically build."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <div className="glass group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-secondary/60">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/30 to-primary/30 text-accent">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-dim">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
