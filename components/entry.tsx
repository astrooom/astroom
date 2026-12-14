import type { Entry } from "@/content/profile";
import { ExtLink } from "./section";

/** Logo tile; falls back to the organisation's initial so every entry aligns the same way. */
function Logo({ entry, small = false }: { entry: Entry; small?: boolean }) {
  const size = small ? 32 : 40;
  return (
    <div
      aria-hidden="true"
      className={`flex ${small ? "h-8 w-8 rounded-md" : "h-10 w-10 rounded-lg"} shrink-0 items-center justify-center overflow-hidden border border-border bg-surface`}
    >
      {entry.logo ? (
        <img
          src={entry.logo}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <span className="text-sm font-semibold text-muted">
          {entry.org.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}

function OrgName({ entry }: { entry: Entry }) {
  return entry.url ? (
    <ExtLink href={entry.url}>{entry.org}</ExtLink>
  ) : (
    <span>{entry.org}</span>
  );
}

/** Description, bullets and stack line shared by entries and nested services. */
function Details({ entry }: { entry: Entry }) {
  return (
    <>
      <p className="leading-7">{entry.description}</p>
      {entry.bullets && entry.bullets.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 leading-7 text-muted">
          {entry.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {entry.stack && (
        <p className="mt-3 text-sm text-muted">
          <span className="font-medium">Stack:</span> {entry.stack}
        </p>
      )}
    </>
  );
}

/** A service nested under a group entry: smaller tile, same role as the group. */
function ServiceItem({ entry }: { entry: Entry }) {
  return (
    <li className="py-5 first:pt-0 last:pb-0">
      <div className="flex items-center gap-3">
        <Logo entry={entry} small />
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4">
          <h4 className="font-semibold">
            <OrgName entry={entry} />
          </h4>
          <p className="text-sm text-muted">{entry.period}</p>
        </div>
      </div>
      {entry.title && <p className="mt-1 text-sm text-muted sm:pl-11">{entry.title}</p>}
      <div className="mt-3 sm:pl-11">
        <Details entry={entry} />
      </div>
    </li>
  );
}

/**
 * One experience or project entry. Entries are separated by rules (the parent
 * list uses `divide-y`) and lead with a logo tile, organisation, role and period.
 * An entry with `services` lists them nested beneath its description.
 */
export function EntryItem({ entry }: { entry: Entry }) {
  return (
    <li className="py-8 first:pt-0 last:pb-0">
      <div className="flex items-center gap-4">
        <Logo entry={entry} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-semibold">
              <OrgName entry={entry} />
            </h3>
            <p className="text-sm text-muted">{entry.period}</p>
          </div>
          {entry.title && <p className="text-sm text-muted">{entry.title}</p>}
        </div>
      </div>
      <div className="mt-4 sm:pl-14">
        <Details entry={entry} />
        {entry.services && entry.services.length > 0 && (
          <ul className="mt-5 divide-y divide-border rounded-lg border border-border p-4 sm:p-5">
            {entry.services.map((service) => (
              <ServiceItem key={service.org} entry={service} />
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
