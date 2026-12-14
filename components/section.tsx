import type { ReactNode } from "react";

/**
 * A titled page section. A full-width rule separates it from the previous one.
 * From `md` up the title sits in a left rail and stays pinned beside the
 * section while it scrolls; below that it stacks above the content.
 * `scroll-mt` keeps the rule just under the sticky header when jumped to.
 */
export function Section({
  id,
  title,
  lead = false,
  children,
}: {
  id: string;
  title: string;
  /** First block of a sub-page: its title is the page's h1 and there is no rule above. */
  lead?: boolean;
  children: ReactNode;
}) {
  const Heading = lead ? "h1" : "h2";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-11 py-12 md:grid md:scroll-mt-14 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-x-10 md:py-16 ${
        lead ? "" : "border-t border-border"
      }`}
    >
      <Heading
        id={`${id}-heading`}
        className="text-xl font-semibold leading-7 tracking-tight text-fg md:sticky md:top-[5.5rem] md:self-start"
      >
        {title}
      </Heading>
      <div className="mt-6 md:mt-0">{children}</div>
    </section>
  );
}

/** External link that opens in a new tab. */
export function ExtLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`link ${className}`}
    >
      {children}
    </a>
  );
}

/** Small "opens elsewhere" arrow that follows an external link's label. */
export function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="ml-1 inline-block h-[0.6em] w-[0.6em] -translate-y-[0.15em] text-muted transition-colors group-hover:text-fg motion-reduce:transition-none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}
