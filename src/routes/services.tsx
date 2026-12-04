import { createFileRoute } from "@tanstack/react-router";
import { CTA, PageHero } from "@/components/site/Layout";
import { services } from "@/components/site/data";
import { icons } from "@/components/site/icons";
import { meta } from "@/components/site/meta";

export const Route = createFileRoute("/services")({
  head: () => meta("Services — Zentra Solutions", "Web development, mobile apps, AI solutions, cloud, UI/UX design and IT consulting in Ghana."),
  component: Services,
});

const stack = ["React", "TypeScript", "Node.js", "React Native", "Flutter", "PostgreSQL", "Cloud hosting", "AI models", "Mobile money payments"];

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything you need to launch and scale." text="One team for strategy, design, engineering and support, so your product moves from idea to market without hand-offs." />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-2">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <div key={s.title} className="flex gap-5 rounded-2xl border border-border bg-card p-7">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/15">{Icon && <Icon className="h-6 w-6 text-primary" />}</div>
              <div className="min-w-0">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </div>
            </div>
          );
        })}
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-2xl font-bold">Tools we work with</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {stack.map((t) => <span key={t} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">{t}</span>)}
        </div>
      </section>
      <CTA />
    </>
  );
}
