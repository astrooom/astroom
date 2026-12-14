import { profile } from "@/content/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto max-w-page px-4 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border py-8 text-sm text-muted">
        <span>
          © {year} {profile.name} · {profile.company.name}
        </span>
        <a
          href="#top"
          className="rounded-md transition-colors hover:text-fg motion-reduce:transition-none"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
