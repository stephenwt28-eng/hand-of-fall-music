"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";

const nav = [
  { href: "/music", label: "Music" },
  { href: "/videos", label: "Videos" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const renderLink = (item: (typeof nav)[number], className: string) => {
    const underline = (
      <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--blood-bright)] transition-transform duration-300 group-hover:scale-x-100" />
    );
    // Plain anchor for the in-page hash link so the browser handles the
    // scroll natively — Next's <Link> drops the hash when navigating to
    // the same pathname.
    if (item.href.includes("#")) {
      return (
        <a key={item.href} href={item.href} onClick={close} className={className}>
          {item.label}
          {underline}
        </a>
      );
    }
    return (
      <Link key={item.href} href={item.href} onClick={close} className={className}>
        {item.label}
        {underline}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ash/80 bg-night/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <Link
          href="/"
          onClick={close}
          className="flex shrink-0 items-center gap-2.5 font-display text-lg uppercase tracking-widest text-bone transition hover:text-glow sm:text-xl"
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

        <nav className="hidden gap-8 text-sm uppercase tracking-widest text-fog sm:flex">
          {nav.map((item) => renderLink(item, "group relative py-1 transition hover:text-bone"))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="shrink-0 text-bone transition hover:text-[var(--blood-bright)] sm:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <nav className="flex flex-col border-t border-ash/80 px-4 py-2 text-sm uppercase tracking-widest text-fog sm:hidden">
          {nav.map((item) => renderLink(item, "group relative border-b border-ash/40 py-3 transition hover:text-bone last:border-none"))}
        </nav>
      ) : null}
    </header>
  );
}
