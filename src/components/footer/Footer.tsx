import Container from "@/components/ui/Container";
import { navLinks } from "@/data/nav";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-secondary to-primary text-xs font-bold text-white">
            UZ
          </span>
          <span className="font-display text-sm font-semibold">
            UZ<span className="text-accent">.ai</span>
          </span>
        </a>

        <nav className="flex flex-wrap justify-center gap-6 text-xs text-text-dim">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-text-dim">
          © {new Date().getFullYear()} Muhammad Usman Zaheer. All systems operational.
        </p>
      </Container>
    </footer>
  );
}
