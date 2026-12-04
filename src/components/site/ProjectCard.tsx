import { ArrowUpRight, Check } from "lucide-react";

type P = { name: string; status: string; url: string; tags: readonly string[]; summary: string; features: readonly string[] };

export function ProjectCard({ p }: { p: P }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">{p.status}</span>
        {p.tags.map((t) => (<span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{t}</span>))}
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold">{p.name}</h3>
      <p className="mt-3 text-muted-foreground">{p.summary}</p>
      <ul className="mt-5 space-y-2 text-sm">
        {p.features.map((f) => (<li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-primary" />{f}</li>))}
      </ul>
      <a href={p.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-1 font-semibold text-primary">
        Visit project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </article>
  );
}
