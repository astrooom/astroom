import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { ExternalArrow, Section } from "@/components/section";

export function ContactSection() {
  const rows: { label: string; value: ReactNode }[] = [
    {
      label: "Email",
      value: (
        <a href={`mailto:${profile.email}`} className="link">
          {profile.email}
        </a>
      ),
    },
    {
      label: "Phone",
      value: (
        <a href={`tel:${profile.phone}`} className="link tabular-nums">
          {profile.phone}
        </a>
      ),
    },
    {
      label: "GitHub",
      value: (
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link group"
        >
          github.com/astrooom
          <ExternalArrow />
        </a>
      ),
    },
    { label: "Discord", value: profile.discord },
    {
      label: "Company",
      value: `${profile.company.name}, ${profile.company.description}`,
    },
  ];

  return (
    <Section id="contact" title="Contact">
      <dl className="space-y-4 sm:space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="sm:grid sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-6"
          >
            <dt className="text-sm leading-7 text-muted">{row.label}</dt>
            <dd className="break-words leading-7 text-fg">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
