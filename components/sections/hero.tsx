import { profile } from "@/content/profile";
import { ExternalArrow } from "@/components/section";

export function Hero() {
  return (
    <section aria-label="Introduction" className="py-12 sm:py-20">
      <h1 className="text-4xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl">
        {profile.name}
      </h1>
      <p className="mt-3 sm:mt-4 sm:text-lg">
        <span className="block text-[15px] text-body sm:inline sm:text-lg">{profile.title}</span>
        <span aria-hidden="true" className="hidden text-muted sm:inline">
          {" · "}
        </span>
        <span className="block text-[15px] text-muted sm:inline sm:text-lg">
          {profile.location}
        </span>
      </p>
      <p className="mt-6 max-w-measure text-[17px] leading-7 text-fg sm:mt-7 sm:text-lg sm:leading-[1.875rem]">
        {profile.summary[0]}
      </p>
      <ul className="mt-6 flex flex-col gap-x-6 gap-y-1 leading-7 sm:mt-7 sm:flex-row sm:flex-wrap">
        <li>
          <a href={`mailto:${profile.email}`} className="link">
            {profile.email}
          </a>
        </li>
        <li>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link group"
          >
            GitHub
            <ExternalArrow />
          </a>
        </li>
        <li className="text-muted">
          Discord: <span className="text-fg">{profile.discord}</span>
        </li>
      </ul>
    </section>
  );
}
