import { createFileRoute } from "@tanstack/react-router";
import { CTA, PageHero } from "@/components/site/Layout";
import { projects } from "@/components/site/data";
import { ProjectCard } from "@/components/site/ProjectCard";
import { meta } from "@/components/site/meta";

export const Route = createFileRoute("/projects")({
  head: () => meta("Projects — Zentra Solutions", "Products Zentra Solutions is building, including Med Pilot AI, an AI co-pilot for healthcare in Ghana."),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects" title="Products we're building right now." text="Alongside client work, we build our own products that solve real problems in Ghana and beyond." />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-12 lg:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
      </section>
      <CTA />
    </>
  );
}
