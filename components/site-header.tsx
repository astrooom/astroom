import { profile } from "@/content/profile";

/** Homepage sections, in page order. Links use `/#id` so they work from sub-pages too. */
export const sectionLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Sticky top bar, no JavaScript. From `sm` up it is one row: mark and name
 * left, section links right. On phones the links get their own full-width row
 * and the bar sticks with a negative offset, so the name row scrolls away and
 * only the single row of links stays pinned.
 */
export function SiteHeader() {
  return (
    <header className="sticky -top-12 z-40 border-b border-border bg-bg/90 backdrop-blur-md sm:top-0">
      <div className="mx-auto max-w-page px-4 sm:flex sm:h-14 sm:items-center sm:justify-between sm:gap-6 sm:px-8">
        <a
          href="/"
          className="flex h-12 w-fit items-center gap-2.5 font-semibold tracking-tight text-fg sm:h-auto"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#16171c] ring-1 ring-inset ring-white/10">
            <img
              src="/astroom_small_transparent.png"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 [image-rendering:pixelated]"
            />
          </span>
          {profile.alias}
        </a>
        <nav aria-label="Sections" className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none] sm:mx-0 sm:-mr-3 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <ul className="flex justify-between text-xs text-muted min-[400px]:text-[13px] sm:justify-end sm:gap-1 sm:text-sm">
            {sectionLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`/#${id}`}
                  className="relative flex h-11 items-center rounded-md transition-colors after:absolute after:-inset-x-1 after:inset-y-0 hover:text-fg motion-reduce:transition-none sm:h-9 sm:px-3 sm:after:hidden"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
