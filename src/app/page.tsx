import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ReleaseCard from "@/components/ReleaseCard";
import { getLatestByType, getLatestRelease, type ReleaseType, typeLabel } from "@/data/releases";
import { site } from "@/data/site";

const formats: ReleaseType[] = ["album", "ep", "single"];

const buttonClass = [
  "group relative inline-flex items-center gap-3 overflow-hidden rounded border border-bone/80 px-7 py-3.5",
  "text-sm uppercase tracking-widest text-bone transition-all duration-300",
  "hover:border-[var(--blood-bright)] hover:shadow-[0_0_30px_-6px_var(--blood-bright)]",
].join(" ");

export default function Home() {
  const latest = getLatestRelease();
  const byFormat = formats
    .map((type) => getLatestByType(type, latest?.slug))
    .filter((release) => release !== undefined);

  return (
    <>
      <section
        className="relative flex min-h-[560px] items-end overflow-hidden bg-cover bg-center sm:min-h-[640px]"
        style={{ backgroundImage: "url(/covers/cover_Sepulchral.png)" }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none motion-reduce:hidden"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "scale(1.6)",
            transformOrigin: "center",
          }}
        >
          <source src="/video/hero-loop.webm" type="video/webm" />
          <source src="/video/hero-loop.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10"
        />
        <div className="relative mx-auto w-full max-w-5xl px-4 pb-16 pt-20 sm:px-6 sm:pt-28">
          <h1 className="text-glow font-display text-6xl uppercase leading-[0.95] tracking-widest sm:text-8xl">
            {site.name}
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link href="/music" className={buttonClass}>
              <span className="relative z-10">Explore the music</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-0 origin-left scale-x-0 bg-[var(--blood)] transition-transform duration-300 group-hover:scale-x-100"
              />
            </Link>
            {site.listenUrl ? (
              <a
                href={site.listenUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm uppercase tracking-widest text-fog transition hover:text-bone"
              >
                Listen everywhere &rarr;
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 pb-24 pt-16 sm:px-6">
        {latest ? (
          <section className="mt-12">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-[var(--blood-bright)]" aria-hidden="true" />
              <p className="text-xs uppercase tracking-[0.3em] text-fog">Latest release</p>
            </div>
            <Link
              href={`/music/${latest.slug}`}
              className="group mt-8 flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12"
            >
              <div className="relative mx-auto aspect-square w-full max-w-xs shrink-0 overflow-hidden shadow-[0_0_70px_-16px_var(--blood-bright)] sm:mx-0 sm:w-80 sm:max-w-none">
                <Image
                  src={latest.cover as string}
                  alt={`${latest.title} cover art`}
                  fill
                  sizes="(min-width: 640px) 320px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-xs uppercase tracking-widest text-[var(--blood-bright)]">
                  {typeLabel[latest.type]} &middot; {latest.year}
                </p>
                <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-6xl">
                  {latest.title}
                </h2>
                {latest.duration ? <p className="mt-3 text-sm text-fog">{latest.duration}</p> : null}
                <p className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-bone/80 transition group-hover:text-[var(--blood-bright)]">
                  Listen now <span aria-hidden="true">&rarr;</span>
                </p>
              </div>
            </Link>
          </section>
        ) : null}

        <section className="mt-28">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl">Discography</h2>
            <Link href="/music" className="text-xs uppercase tracking-widest text-fog hover:text-bone">
              Browse all &rarr;
            </Link>
          </div>
          <div className="divider mt-4" />
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {byFormat.map((release) => (
              <div key={release.slug}>
                <p className="mb-3 text-xs uppercase tracking-widest text-fog">
                  Latest {typeLabel[release.type].toLowerCase()}
                </p>
                <ReleaseCard release={release} />
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-28 scroll-mt-24">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--blood-bright)]">Reach out</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Contact</h2>
          <div className="divider mt-8" />
          <p className="mt-8 text-fog">
            Got a question, feedback, or just want to say hello? Send a message below.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </section>
      </div>
    </>
  );
}
