import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hand of Fall is an instrumental metal project blending thall metal, black metal, horror soundtracks, dark ambient, and video game music.",
};

export default function AboutPage() {
  return (
    <div className="relative mx-auto max-w-3xl overflow-hidden px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
      <Image
        src="/logo.png"
        alt=""
        width={900}
        height={900}
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 w-[640px] max-w-none select-none opacity-[0.05] invert sm:-right-64 sm:w-[820px]"
      />
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--blood-bright)]">Who</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">About</h1>
      <div className="divider mt-8" />

      <p className="mt-8 text-lg text-bone/90">
        Hand of Fall is an instrumental metal project that combines thall metal, black metal,
        horror soundtracks, dark ambient, and video game music. The music is paired with visuals
        that typically display uncanny imagery, with random objects found in natural landscapes
        and interior structures, hinting at an underlying story which the music never states. Its
        name comes from a red hand sculpture, an object of inauspicious mystery. The project is
        created, written and produced by Daniel Tobin, with his twin brother Stephen Tobin more
        recently contributing to songwriting.
      </p>

      <section className="mt-12">
        <p className="text-xs uppercase tracking-widest text-fog">Origins</p>
        <div className="divider mt-3" />
        <p className="mt-5 text-fog">
          The project started in 2023 as a black metal&ndash;adjacent solo project with a heavy
          video game music influence. Its debut was an EP called &ldquo;Prelude to the
          Unforeseeable,&rdquo; released October 6th, 2023. The only recorded instrument was a
          heavily distorted bass guitar.
        </p>
      </section>

      <section className="mt-12">
        <p className="text-xs uppercase tracking-widest text-fog">The albums</p>
        <div className="divider mt-3" />

        <div className="mt-6">
          <Link
            href="/music/tainted-legacy"
            className="font-display text-xl text-bone transition hover:text-[var(--blood-bright)]"
          >
            Tainted Legacy
          </Link>
          <p className="mt-2 text-fog">
            The slow, somber debut album with red-scale imagery that leaves its significance open
            to the listener, a deliberate ambiguity that carries through every release. This was
            the first time 7- and 8-string guitars were used to record. Songs like &ldquo;Relic,&rdquo;
            &ldquo;Wounds&rdquo; and the title track &ldquo;Tainted Legacy&rdquo; set the anguished
            mood, and the closer, &ldquo;[B]ode,&rdquo; runs 15 minutes, its complementary image
            showing a burlap mask hung from a tree branch in the woods. This exemplifies the
            contrast of nature and uncanny objects typically found in the project&rsquo;s imagery.
            On April 1st, 2026, this album was re-recorded with new drum samples and five bonus
            tracks, four of them renamed and reproduced versions of tracks from the first EP.
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/music/sepulchral"
            className="font-display text-xl text-bone transition hover:text-[var(--blood-bright)]"
          >
            Sepulchral
          </Link>
          <p className="mt-2 text-fog">
            A heavier follow-up in which elements of thall metal and analog horror bled into the
            overall style. As for its artwork, there is an interplay between photography and
            charcoal art. Songs like &ldquo;Jacks &amp; Wolves&rdquo; and &ldquo;Lost&rdquo; bring
            more jarring rhythms and experimental breakdowns, while slower songs such as
            &ldquo;Domum&rdquo; and &ldquo;Crossroads&rdquo; keep the project&rsquo;s mournful
            side. The song &ldquo;Dread&rdquo; is the major turning point in the album and its
            prime analog horror moment, with unnerving samples, soundfont melodies, a
            spine-chilling text-to-speech whisper voice, and a jumpscare at the end. Right after
            comes the title track &ldquo;Sepulchral,&rdquo; a heavy 17-minute climax, and lastly,
            &ldquo;A Blessing &amp; A Curse,&rdquo; the slow, mournful closer of the album.
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/music/welcome-to-pumpkin-vale"
            className="font-display text-xl text-bone transition hover:text-[var(--blood-bright)]"
          >
            Welcome to Pumpkin Vale
          </Link>
          <p className="mt-2 text-fog">
            The third album saw more songwriting and conceptual involvement from Stephen, who is
            credited for its title. It was released on the twins&rsquo; birthday. This album
            displays rich Halloween-related imagery with jack-o&rsquo;-lanterns, spooky orange
            landscapes, a dark castle, a black cat, a full moon, and the red hand sculpture that
            gave the project its name. The music was intended to be a step heavier than the
            previous release, songs like &ldquo;Carve,&rdquo; &ldquo;Sleep Paralysis
            Demons,&rdquo; and &ldquo;Inquisitors&rdquo; spearheading that approach. The album ends
            with another 17-minute track, &ldquo;It All Burns,&rdquo; centered around the viewpoint
            of an entity called Jack, a massive anthropomorphized jack-o&rsquo;-lantern who resides
            deep under the dark castle that appears in the album cover. The song is considered the
            defining essence of Hand of Fall, combining emotions such as burning rage, grief, and
            fleeting joy while amalgamating thall metal, video game and horror soundtrack
            influences, and samples that instill dread.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <p className="text-xs uppercase tracking-widest text-fog">Between albums</p>
        <div className="divider mt-3" />
        <p className="mt-5 text-fog">
          There are also numerous EPs and singles released between the primary albums, including
          three winter-themed EPs all under the title &ldquo;Dreams of Winter,&rdquo; divided into
          parts I, II, and III. There is notably an EP called &ldquo;Safe Up There?&rdquo; which
          departs from the spooky material and includes a photograph of a white statue with two
          cherubs and a hot air balloon above. This was inspired by the concept of liminal spaces
          with a bright, nostalgic sound reflected in the imagery and music itself.
        </p>
      </section>

      <section className="mt-12">
        <p className="text-xs uppercase tracking-widest text-fog">Influences</p>
        <div className="divider mt-3" />
        <p className="mt-5 text-fog">
          Xasthur, Humanity&rsquo;s Last Breath, Vildhjarta, Meshuggah, the band Red, dark ambient
          music, and video games ranging from the Mario franchise to horror titles like Bloodborne
          and Silent Hill.
        </p>
      </section>

      <section className="mt-12">
        <p className="text-xs uppercase tracking-widest text-fog">What&rsquo;s next</p>
        <div className="divider mt-3" />
        <p className="mt-5 text-fog">
          Releasing something every October for four years has made the project something of a
          tradition. A fourth Hand of Fall album is currently in the works, and whatever story that
          lies beneath the imagery continues.
        </p>
      </section>

      <p className="mt-16 font-display text-[var(--blood-bright)]">
        Listeners may find Hand of Fall&rsquo;s music and imagery to be disturbing.
        <br />
        You have been warned.
      </p>
    </div>
  );
}
