import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { href: "/music", label: "Music" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="border-b border-ash">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
        <Link href="/" className="font-display text-lg uppercase tracking-widest sm:text-xl">
          {site.name}
        </Link>
        <nav className="flex gap-4 text-sm text-fog sm:gap-6">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-bone">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
