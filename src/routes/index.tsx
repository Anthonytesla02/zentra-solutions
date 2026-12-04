import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { CTA } from "@/components/site/Layout";
import { services, projects } from "@/components/site/data";
import { icons } from "@/components/site/icons";
import { ProjectCard } from "@/components/site/ProjectCard";
import { meta } from "@/components/site/meta";

// The home route ships no og:image, so serve-time hosting can inject the project's social preview.
export const Route = createFileRoute("/")({
  head: () => meta("Zentra Solutions — Web, App & AI Development in Ghana", "Zentra Solutions is an Accra-based IT agency building modern websites, mobile apps and AI products."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-24 md:pt-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary" /> Built in Accra, Ghana
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            We build the <span className="text-gradient">digital products</span> Africa runs on.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Zentra Solutions is an IT solutions agency crafting websites, mobile apps and AI-powered platforms for startups, businesses and institutions.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3 font-semibold text-primary-foreground shadow-glow">
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/projects" className="inline-flex rounded-full border border-border px-7 py-3 font-semibold hover:bg-secondary">
              See our work
            </Link>
          </div>
          <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-border pt-8">
            {[["6", "Core services"], ["AI-first", "Approach"], ["100%", "Ghanaian-owned"]].map(([v, l]) => (
              <div key={l}><dt className="font-display text-2xl font-bold md:text-3xl">{v}</dt><dd className="text-sm text-muted-foreground">{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">What we do</p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">End-to-end technology services</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">All services <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <div key={s.title} className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                {Icon && <Icon className="h-8 w-8 text-primary" />}
                <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Currently building</p>
        <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Our products in progress</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">How we work</p>
        <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">From idea to launch</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {[["Discover", "We learn your goals, users and constraints."], ["Design", "We shape flows and interfaces you can click through."], ["Build", "We develop in short cycles with regular demos."], ["Launch & grow", "We ship, monitor and keep improving."]].map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-border p-6">
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <CTA />
    </>
  );
}
