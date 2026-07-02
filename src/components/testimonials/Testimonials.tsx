import { Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "Usman automated our lead generation and saved us 20+ hours weekly. Our pipeline runs itself now.",
    name: "Sarah M.",
    role: "Founder, Real Estate Brokerage",
  },
  {
    quote:
      "The voice AI receptionist paid for itself in the first month. We stopped losing bookings to missed calls.",
    name: "David K.",
    role: "Operations Lead, Restaurant Group",
  },
  {
    quote:
      "Clean handoff, clear documentation, and it just works. Exactly what we needed for our hiring pipeline.",
    name: "Priya R.",
    role: "HR Manager, Recruitment Agency",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="What clients say" align="center" />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="glass h-full rounded-2xl p-7 shadow-lg shadow-secondary/5">
                <Quote size={22} className="text-secondary" />
                <p className="mt-4 text-sm leading-relaxed text-white/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-text-dim">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
