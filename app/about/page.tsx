import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { Section } from "@/components/section";
import { AboutBody } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { SkillsSection } from "@/components/sections/skills";
import { EducationSection } from "@/components/sections/education";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "About",
  description: `About astroom: ${profile.title} based in ${profile.location}. Background, experience, skills and education.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Section id="about" title="About" lead>
        <p className="mb-6 leading-7 text-muted">
          {profile.name} · {profile.title}
        </p>
        <AboutBody />
      </Section>
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
