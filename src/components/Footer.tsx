import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-ash">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-fog">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        {site.links.length ? (
          <ul className="flex gap-4">
            {site.links.map((link) => (
              <li key={link.url}>
                <a href={link.url} className="hover:text-bone">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </footer>
  );
}
