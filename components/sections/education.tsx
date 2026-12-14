import { education, languages, type Course } from "@/content/profile";
import { Section } from "@/components/section";

function formatCredits(credits: number) {
  return `${credits % 1 === 0 ? credits.toFixed(1) : credits} hp`;
}

/** Collapsible course list. Native <details>, so it works without JavaScript. */
function Courses({ courses }: { courses: Course[] }) {
  const completed = courses.filter((c) => c.status === "completed").length;
  return (
    <details className="group mt-4 rounded-lg border border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <span>
          Courses{" "}
          <span className="font-normal text-muted">
            ({courses.length}
            {completed < courses.length ? `, ${completed} completed` : ""})
          </span>
        </span>
        <span
          aria-hidden="true"
          className="text-muted transition-transform group-open:rotate-90 motion-reduce:transition-none"
        >
          ›
        </span>
      </summary>
      <ul className="divide-y divide-border border-t border-border">
        {courses.map((course) => (
          <li
            key={course.code}
            className="flex items-baseline justify-between gap-4 px-4 py-2.5 text-sm"
          >
            <span className="min-w-0">
              {course.name}{" "}
              <span className="whitespace-nowrap text-muted">· {course.code}</span>
              {course.status === "in-progress" && (
                <span className="ml-2 whitespace-nowrap rounded border border-border bg-surface px-1.5 py-0.5 text-xs text-muted">
                  In progress
                </span>
              )}
            </span>
            <span className="shrink-0 tabular-nums text-muted">
              {formatCredits(course.credits)}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <ol className="divide-y divide-border">
        {education.map((item) => (
          <li key={item.degree} className="py-6 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold">{item.degree}</h3>
              <p className="text-sm text-muted">{item.period}</p>
            </div>
            <p className="text-sm text-muted">
              {item.school} · {item.credits} hp
            </p>
            <p className="text-sm text-muted">{item.programme}</p>
            {item.description && (
              <p className="mt-4 leading-7">{item.description}</p>
            )}
            <Courses courses={item.courses} />
          </li>
        ))}
      </ol>
      <p className="mt-6 leading-7">
        <span className="text-sm font-medium text-muted">Languages:</span>{" "}
        {languages.join(", ")}
      </p>
    </Section>
  );
}
