import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Heart } from "lucide-react";
import { CTA, PageHero } from "@/components/site/Layout";
import { company } from "@/components/site/data";
import { meta } from "@/components/site/meta";

export const Route = createFileRoute("/about")({
  head: () => meta("About Zentra Solutions — Ghanaian IT Startup", "Meet Zentra Solutions, an Accra-based IT startup founded by Andrews Lartey."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="A Ghanaian startup engineering what's next." text={`${company.name} is a young IT solutions agency based in Afienya, Accra. We help organisations turn ideas into reliable software, from websites and mobile apps to AI products.`} />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-3">
        {[[Target, "Mission", "Make world-class software accessible to businesses across Ghana and Africa."], [Eye, "Vision", "Become Africa's most trusted partner for digital and AI innovation."], [Heart, "Values", "Craft, honesty, speed and solutions built around real local needs."]].map(([I, t, d]) => {
          const Icon = I as typeof Target;
          return (
            <div key={t as string} className="rounded-2xl border border-border bg-card p-7">
              <Icon className="h-7 w-7 text-primary" />
              <h3 className="mt-4 font-display text-xl font-semibold">{t as string}</h3>
              <p className="mt-2 text-muted-foreground">{d as string}</p>
            </div>
          );
        })}
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid items-center gap-10 rounded-3xl border border-border bg-card p-8 md:grid-cols-[auto_1fr] md:p-12">
          <div className="grid h-32 w-32 place-items-center rounded-3xl bg-gradient-primary font-display text-4xl font-bold text-primary-foreground">AL</div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Founder</p>
            <h2 className="mt-2 font-display text-3xl font-bold">{company.founder}</h2>
            <p className="mt-4 text-muted-foreground">
              Andrews founded Zentra Solutions to give Ghanaian businesses access to the same quality of software as global tech companies, built by people who understand the local market. He leads the team's product, engineering and AI work, including Med Pilot AI.
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
