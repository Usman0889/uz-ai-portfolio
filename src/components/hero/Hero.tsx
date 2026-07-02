"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/ui/MagneticButton";
import TypingRoles from "./TypingRoles";
import WorkflowCanvas from "./WorkflowCanvas";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 md:pb-32 md:pt-20">
      <div className="grid-fade pointer-events-none absolute inset-0 -z-10" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse, var(--primary) 0%, transparent 65%)",
        }}
      />

      <Container className="grid items-center gap-16 md:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-text-dim"
          >
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
            Available for new automation projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            I Build AI Employees
            <br />
            That Work 24/7
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-text-dim"
          >
            So businesses scale without hiring. I design and ship{" "}
            <TypingRoles /> that run in the background of your operations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#contact" variant="primary">
              Book Call <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#projects" variant="ghost">
              <PlayCircle size={16} /> View Projects
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex items-center gap-6 text-xs text-text-dim"
          >
            <span>Trusted stack:</span>
            <span className="flex items-center gap-4 opacity-80">
              <span>OpenAI</span>
              <span>n8n</span>
              <span>Vapi</span>
              <span>LangChain</span>
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <WorkflowCanvas />
        </motion.div>
      </Container>
    </section>
  );
}
