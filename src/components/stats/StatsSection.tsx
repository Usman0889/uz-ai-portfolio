import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Counter from "./Counter";

const stats = [
  { value: 50, suffix: "+", label: "Workflows Automated" },
  { value: 20, suffix: "+", label: "AI Agents Shipped" },
  { value: 10, suffix: "+", label: "Business Systems Built" },
  { value: 24, suffix: "/7", label: "Automation Uptime" },
];

export default function StatsSection() {
  return (
    <section className="border-y border-line bg-bg-raised/40 py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-3xl font-semibold text-gradient md:text-4xl">
                <Counter target={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-text-dim">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
