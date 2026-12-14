import { skills } from "@/content/profile";
import { Section } from "@/components/section";

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-4 sm:space-y-3">
        {skills.map((group) => (
          <div
            key={group.group}
            className="sm:grid sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-6"
          >
            <dt className="text-sm leading-7 text-muted">{group.group}</dt>
            <dd>
              <ul className="leading-7 text-fg">
                {group.items.map((item, i) => (
                  <li key={item} className="inline">
                    <span className="whitespace-nowrap">{item}</span>
                    {i < group.items.length - 1 && (
                      <span className="text-muted">, </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
