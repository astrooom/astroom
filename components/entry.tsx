import type { Entry } from "@/content/profile";
import { ExternalArrow } from "./section";

/** Logo tile; falls back to the organisation's initial so every entry aligns the same way. */
function Logo({ entry, small = false }: { entry: Entry; small?: boolean }) {
  const size = small ? 32 : 40;
  return (
    <div
      aria-hidden="true"
      className={`flex ${
        small ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-[10px]"
      } shrink-0 items-center justify-center overflow-hidden border border-border bg-tile`}
    >
      {entry.logo ? (
        <img
          src={entry.logo}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          className={`h-full w-full object-contain ${small ? "p-1" : "p-1.5"}`}
        />
      ) : (
        <span className={`${small ? "text-xs" : "text-sm"} font-semibold text-muted`}>
          {entry.org.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}

function OrgName({ entry }: { entry: Entry }) {
  return entry.url ? (
    <a
      href={entry.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-sm underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-fg motion-reduce:transition-none"
    >
      {entry.org}
      <ExternalArrow />
    </a>
  ) : (
    <span>{entry.org}</span>
  );
}

/**
 * Name, period and role. From `sm` up the period sits right of the name;
 * on phones it drops to its own line under the role so it never wraps mid-date.
 */
function Heading({ entry, level }: { entry: Entry; level: "h3" | "h4" }) {
  const Name = level;
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4">
      <Name className={`font-semibold text-fg ${level === "h3" ? "leading-7" : "leading-6"}`}>
        <OrgName entry={entry} />
      </Name>
      <p className="order-last w-full text-sm leading-6 tabular-nums text-muted sm:order-none sm:w-auto">
        {entry.period}
      </p>
      {entry.title && (
        <p className="w-full text-sm leading-6 text-muted">{entry.title}</p>
      )}
    </div>
  );
}

/** Description, bullets and stack line shared by entries and nested services. */
function Details({ entry }: { entry: Entry }) {
  return (
    <>
      <p className="leading-7 text-body">{entry.description}</p>
      {entry.bullets && entry.bullets.length > 0 && (
        <ul className="dash-list mt-3 space-y-1.5 text-[15px] leading-6 text-muted">
          {entry.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {entry.stack && (
        <p className="mt-4 text-sm leading-6 text-muted">
          <span className="font-medium text-fg">Stack</span>
          <span className="mx-2 text-border">/</span>
          {entry.stack}
        </p>
      )}
    </>
  );
}

/** A service nested under a group entry: smaller tile, shares the group's role. */
function ServiceItem({ entry }: { entry: Entry }) {
  return (
    <li className="py-5 first:pt-0 last:pb-0">
      <div className="flex items-center gap-3">
        <Logo entry={entry} small />
        <Heading entry={entry} level="h4" />
      </div>
      <div className="mt-3 sm:pl-11">
        <Details entry={entry} />
      </div>
    </li>
  );
}

/**
 * One experience or project entry. Entries are separated by rules (the parent
 * list uses `divide-y`) and lead with a logo tile, organisation, role and period.
 * An entry with `services` lists them in a tinted panel beneath its description.
 */
export function EntryItem({ entry }: { entry: Entry }) {
  return (
    <li className="py-9 first:pt-0 last:pb-0">
      <div className="flex items-start gap-4">
        <Logo entry={entry} />
        <Heading entry={entry} level="h3" />
      </div>
      <div className="mt-4 sm:pl-14">
        <Details entry={entry} />
        {entry.services && entry.services.length > 0 && (
          <ul className="mt-5 divide-y divide-border rounded-xl bg-surface p-5">
            {entry.services.map((service) => (
              <ServiceItem key={service.org} entry={service} />
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
