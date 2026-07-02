import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Recent systems in production"
          description="A few of the workflows currently running inside real businesses."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1}>
              <a
                href="#contact"
                className="glass group flex h-full flex-col rounded-2xl p-7 transition-colors duration-300 hover:border-secondary/60"
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-full border border-line px-3 py-1 text-xs text-secondary">
                    {p.category}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-text-dim transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>

                <p className="mt-3 text-sm text-text-dim">
                  <span className="font-semibold text-white/80">Problem — </span>
                  {p.problem}
                </p>
                <p className="mt-2 text-sm text-text-dim">
                  <span className="font-semibold text-white/80">Solution — </span>
                  {p.solution}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] text-text-dim">
                  {p.workflow.map((step, idx) => (
                    <span key={step} className="flex items-center gap-1.5">
                      <span className="rounded-md bg-white/5 px-2 py-1">
                        {step}
                      </span>
                      {idx < p.workflow.length - 1 && (
                        <span className="text-secondary">→</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <p className="text-sm font-medium text-accent">{p.roi}</p>
                  <p className="text-xs text-text-dim">{p.stack.join(" · ")}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
