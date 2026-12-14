import { education, languages, type Course } from "@/content/profile";
import { Section } from "@/components/section";

function formatCredits(credits: number) {
  return `${credits % 1 === 0 ? credits.toFixed(1) : credits} hp`;
}

/** Collapsible course list. Native <details>, so it works without JavaScript. */
function Courses({ courses }: { courses: Course[] }) {
  const completed = courses.filter((c) => c.status === "completed").length;
  return (
    <details className="group mt-4">
      <summary className="-mx-2 inline-flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-fg transition-colors hover:bg-surface motion-reduce:transition-none">
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="h-3 w-3 text-muted transition-transform group-open:rotate-90 motion-reduce:transition-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m4.5 2.5 3.5 3.5-3.5 3.5" />
        </svg>
        Courses
        <span className="font-normal tabular-nums text-muted">
          {courses.length}
          {completed < courses.length ? `, ${completed} completed` : ""}
        </span>
      </summary>
      <ul className="mt-2 divide-y divide-border border-t border-border text-sm leading-6">
        {courses.map((course) => (
          <li key={course.code} className="flex items-baseline gap-4 py-2.5 sm:gap-6">
            <span className="min-w-0 flex-1 text-body sm:flex sm:items-baseline sm:justify-between sm:gap-6">
              <span>
                {course.name}
                {course.status === "in-progress" && (
                  <span className="ml-2.5 inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-fg">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    In progress
                  </span>
                )}
              </span>{" "}
              <span className="whitespace-nowrap tabular-nums text-muted">
                {course.code}
              </span>
            </span>
            <span className="w-14 shrink-0 text-right tabular-nums text-muted">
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
          <li key={item.degree} className="py-9 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold leading-7 text-fg">{item.degree}</h3>
              <p className="order-last w-full text-sm leading-6 tabular-nums text-muted sm:order-none sm:w-auto">
                {item.period}
              </p>
              <p className="w-full text-sm leading-6 text-muted">
                {item.school} · {item.credits} hp
              </p>
              <p className="w-full text-sm leading-6 text-muted">{item.programme}</p>
            </div>
            {item.description && (
              <p className="mt-4 leading-7 text-body">{item.description}</p>
            )}
            <Courses courses={item.courses} />
          </li>
        ))}
        <li className="pt-9 sm:grid sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-6">
          <h3 className="text-sm font-normal leading-7 text-muted">Languages</h3>
          <p className="leading-7 text-fg">{languages.join(", ")}</p>
        </li>
      </ol>
    </Section>
  );
}
