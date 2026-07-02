import { Mail, MessageCircle, Calendar } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

function LinkedinIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

const options = [
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/00000000000" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Mail, label: "Email", href: "mailto:hello@uz.ai" },
  { icon: Calendar, label: "Calendly", href: "https://calendly.com" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background: "radial-gradient(ellipse, var(--secondary) 0%, transparent 65%)",
        }}
      />
      <Container className="text-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Contact
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold text-white md:text-4xl">
            Ready to automate your business with AI?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-dim">
            Let&apos;s build intelligent systems that save time and scale
            operations — starting with a free 20-minute discovery call.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <MagneticButton href="https://calendly.com" variant="primary">
            Book Discovery Call
          </MagneticButton>
        </Reveal>

        <Reveal delay={0.2} className="mt-14 flex flex-wrap justify-center gap-4">
          {options.map((o) => {
            const Icon = o.icon;
            return (
              <a
                key={o.label}
                href={o.href}
                className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm text-text-dim transition-colors hover:border-secondary/60 hover:text-white"
              >
                <Icon size={16} className="text-accent" />
                {o.label}
              </a>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
