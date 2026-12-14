import type { ReactNode } from "react";
import { projects } from "@/content/profile";
import { EntryItem } from "@/components/entry";
import { Section } from "@/components/section";

export function ProjectsSection({
  lead = false,
  intro,
}: {
  /** Render as the opening block of a sub-page (title becomes the h1). */
  lead?: boolean;
  intro?: ReactNode;
}) {
  return (
    <Section id="projects" title="Projects" lead={lead}>
      {intro}
      <ol className="divide-y divide-border">
        {projects.map((entry) => (
          <EntryItem key={entry.org} entry={entry} />
        ))}
      </ol>
    </Section>
  );
}
