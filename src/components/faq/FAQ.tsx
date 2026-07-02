"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const faqs = [
  {
    q: "What platforms do you use?",
    a: "Mostly n8n, Make, and Zapier for orchestration, OpenAI and LangChain for the AI layer, and Vapi or ElevenLabs for voice — wired into whatever CRM or tool you already run on.",
  },
  {
    q: "How long does automation take?",
    a: "Most single workflows ship in 1–2 weeks. Multi-agent systems or voice AI builds typically take 3–4 weeks depending on integrations.",
  },
  {
    q: "Can you integrate with CRM systems?",
    a: "Yes — HubSpot, GoHighLevel, Airtable, Salesforce, and most CRMs with an API or Zapier/Make connector.",
  },
  {
    q: "Do you build AI voice agents?",
    a: "Yes, including inbound receptionists, outbound calling agents, and appointment-booking assistants using Vapi and ElevenLabs.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Common questions" align="center" />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="glass overflow-hidden rounded-2xl">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-white">{f.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-secondary transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-text-dim">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
