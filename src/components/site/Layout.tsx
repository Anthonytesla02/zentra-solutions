import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MapPin, Mail, Phone } from "lucide-react";
import { company } from "./data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">Z</span>
      <span>Zentra<span className="text-primary">.</span></span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden rounded-full bg-gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow md:inline-flex">
          Start a project
        </Link>
        <button aria-label="Menu" className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border px-5 py-3 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-muted-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            A Ghanaian IT solutions agency building websites, apps and AI products for ambitious businesses.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {nav.map((n) => (<li key={n.to}><Link to={n.to} className="hover:text-foreground">{n.label}</Link></li>))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" />{company.address}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" />{company.email}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" />{company.phone}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {company.name}. Founded by {company.founder}. Made in Ghana.
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-20">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 text-center shadow-glow md:p-16">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-primary" />
        <h2 className="font-display text-3xl font-bold md:text-4xl">Have an idea? Let's build it.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Tell us about your project and we'll get back to you with next steps.</p>
        <Link to="/contact" className="mt-8 inline-flex rounded-full bg-gradient-primary px-7 py-3 font-semibold text-primary-foreground">
          Contact us
        </Link>
      </div>
    </section>
  );
}
