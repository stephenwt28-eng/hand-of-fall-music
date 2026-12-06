import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-ash/80">
      <div className="divider absolute -top-px" />
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-10 text-sm text-fog sm:px-6">
        <p className="font-display tracking-wide text-fog/80">
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex gap-6 text-xs uppercase tracking-widest">
          {site.listenUrl ? (
            <li>
              <a
                href={site.listenUrl}
                target="_blank"
                rel="noreferrer"
                className="text-bone/80 transition hover:text-[var(--blood-bright)]"
              >
                Listen
              </a>
            </li>
          ) : null}
          {site.links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-bone"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
