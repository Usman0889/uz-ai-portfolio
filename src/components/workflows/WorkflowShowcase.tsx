"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const pipelines = [
  { steps: ["Lead", "Apollo", "AI", "CRM", "Email"] },
  { steps: ["Voice Call", "STT", "GPT", "Calendar"] },
  { steps: ["Invoice", "OCR", "AI", "ERP"] },
];

function Pipeline({ steps, delay }: { steps: string[]; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="glass overflow-x-auto rounded-2xl p-6 md:p-8">
        <div className="flex min-w-max items-center gap-3">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div className="relative rounded-xl border border-line bg-bg-raised px-5 py-4 text-sm font-medium text-white">
                {step}
                <span className="absolute -right-1 -top-1 h-2 w-2 animate-pulse-dot rounded-full bg-accent" />
              </div>
              {i < steps.length - 1 && (
                <div className="relative h-px w-10 bg-line md:w-14">
                  <motion.span
                    className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-accent"
                    initial={{ left: "0%" }}
                    animate={{ left: "100%" }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.3,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function WorkflowShowcase() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Inside the systems"
          title="Real pipelines, running live"
          description="Every project starts as a workflow diagram before it becomes code. Here's what a few look like in production."
        />

        <div className="mt-14 space-y-5">
          {pipelines.map((p, i) => (
            <Pipeline key={p.steps.join("-")} steps={p.steps} delay={i * 0.1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
