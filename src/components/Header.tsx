import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { href: "/music", label: "Music" },
  { href: "/videos", label: "Videos" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ash/80 bg-night/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg uppercase tracking-widest text-bone transition hover:text-glow sm:text-xl"
        >
          <Image
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-7 w-7 shrink-0 invert sm:h-8 sm:w-8"
          />
          {site.name}
        </Link>
        <nav className="flex gap-5 text-xs uppercase tracking-widest text-fog sm:gap-8 sm:text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-1 transition hover:text-bone"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--blood-bright)] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
