"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { profile, projects } from "@/lib/profile";
import { openNotes } from "./open";
import "./walk.css";

/**
 * The portfolio is a gallery you walk through. Without 3D it is the same words and pictures in a stack.
 * To hang another project, add its slug here. `img` is in public/portfolio, and in public/portfolio/wall
 * with a short silent loop of the same name. The hall itself is components/three/gallery.ts.
 */
const HUNG = [
  { slug: "gosteam-os", img: "gs-today", tone: "dusk" },
  { slug: "studios", img: "gs-home-robotics", tone: "gold" },
  { slug: "gosteam-site", img: "gs-site", tone: "purple" },
  { slug: "world", img: "gs-port", tone: "cream" },
  { slug: "instaflow", img: "instaflow-flow", tone: "purple" },
  { slug: "lead-catcher", img: "leadcatcher-sheet", tone: "gold" },
  { slug: "agent-os", img: "agent-os", tone: "dusk" },
  { slug: "airmark-ems", img: "airmark-dashboard", tone: "cream" },
  { slug: "ai-film", img: "film-star", tone: "night" },
].map((h) => ({ ...h, p: projects.find((p) => p.slug === h.slug)! }));
const N = HUNG.length + 2;
const TONES = ["ink", ...HUNG.map((h) => h.tone), "ink"];
const NAMES = ["Entrance", ...HUNG.map((h) => h.p.name), "The empty frame"];

export function Walk() {
  const box = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cinema = useRef<HTMLDialogElement>(null);
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(0);
  const [film, setFilm] = useState<(typeof HUNG)[number] | null>(null);

  useEffect(() => {
    let gone = false, end: (() => void) | undefined;
    const read = () => {
      const b = box.current;
      return b ? (64 - b.getBoundingClientRect().top) / (b.querySelector<HTMLElement>(".walk-step")?.offsetHeight || innerHeight) : 0;
    };
    const stop = (e: Event) => setAt((e as CustomEvent<number>).detail);
    const el = canvas.current;
    (async () => {
      const kit = await import("../three/kit");
      if (gone || !el || !kit.canPlay()) return;
      const { gallery } = await import("../three/gallery");
      await document.fonts.ready;
      if (gone) return;
      el.addEventListener("stop", stop);
      const jumped = !!location.hash;
      try { end = gallery(el, HUNG.map((h) => ({ img: h.img, film: h.img, tone: h.tone })), "/isaac-ivory.webp", { read }).end; } catch { return; }
      setOn(true);
      // The page grows when the hall opens, so an address like #skills has to be found again.
      if (jumped) requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector(CSS.escape(location.hash).replace("\\#", "#"))?.scrollIntoView({ behavior: "instant" as ScrollBehavior })));
    })().catch(() => {});
    return () => { gone = true; el?.removeEventListener("stop", stop); end?.(); };
  }, []);

  const go = (i: number) => {
    const b = box.current, s = b?.querySelector<HTMLElement>(".walk-step")?.offsetHeight ?? innerHeight;
    if (b) scrollTo({ top: b.getBoundingClientRect().top + scrollY - 64 + i * s, behavior: "smooth" });
  };
  const watch = (h: (typeof HUNG)[number]) => { setFilm(h); cinema.current?.showModal(); };
  const shut = () => { cinema.current?.close(); setFilm(null); };
  const stop = (i: number) => ({ "data-on": at === i || undefined, "data-tone": TONES[i], inert: on && at !== i });

  return (
    <section ref={box} id="work" className="walk" data-live={on || undefined} style={{ "--n": N } as React.CSSProperties}>
      <i className="walk-step" aria-hidden />
      <div className="walk-stage" data-tone={TONES[at]}>
        <canvas ref={canvas} aria-hidden />
        <i className="walk-shade" aria-hidden />

        <div className="stop stop-0" {...stop(0)}>
          <h1>Don’t read about my work. <em>Walk through it.</em></h1>
          <p>I’m Isaac, a full-stack engineer. I’m free now for contract and part-time work, in hours that overlap the UK and EU.</p>
          <div className="stop-keys">
            <a className="pk" href={`mailto:${profile.email}`}>Email me</a>
            <Link className="pk pk-2" href="/cv">View my CV</Link>
          </div>
          <Image className="stop-flat stop-me" src="/isaac-ivory.webp" alt="Isaac Oyedeji, full-stack software engineer, in an ivory suit with a gold tie" width={1122} height={1402} priority sizes="(min-width: 768px) 440px, 90vw" />
        </div>

        {HUNG.map((h, i) => (
          <article key={h.slug} className="stop" {...stop(i + 1)}>
            <h2>{h.p.name}</h2>
            <p>{h.p.oneLine}</p>
            {h.p.impact ? <dl>{h.p.impact.slice(0, 3).map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl> : null}
            <Image className="stop-flat" src={`/portfolio/wall/${h.img}.webp`} alt={h.p.images?.[0].alt ?? h.p.name} width={1280} height={800} sizes="92vw" />
            <div className="stop-keys">
              {h.p.video ? (
                <button type="button" className="pk pk-fg" onClick={() => watch(h)} aria-label={`Watch ${h.p.name} work`}>
                  <svg viewBox="0 0 20 20" aria-hidden><path d="M6 3.5v13l11-6.5z" fill="currentColor" /></svg>Watch it work
                </button>
              ) : null}
              <button type="button" className="pk pk-soft" onClick={() => openNotes(h.slug)} aria-label={`How I built ${h.p.name}`}>How I built it</button>
            </div>
          </article>
        ))}

        <div className="stop stop-end" {...stop(N - 1)}>
          <h2>This frame is empty. <em>What goes in it?</em></h2>
          <p>Tell me the job your business still does by hand. I’ll reply with how I would build it.</p>
          <div className="stop-keys">
            <a className="pk" href={`mailto:${profile.email}?subject=A%20frame%20for%20my%20project`}>Tell me about it</a>
            <a className="pk pk-2" href="#more">See everything in one list</a>
          </div>
        </div>

        <nav className="plan" aria-label="Walk to a project">
          {NAMES.map((n, i) => <button key={n} type="button" aria-current={at === i || undefined} aria-label={n} onClick={() => go(i)}><span>{n}</span></button>)}
        </nav>
      </div>

      <dialog ref={cinema} className="show-film" onClose={() => setFilm(null)} onClick={(e) => { if (e.target === e.currentTarget) shut(); }} aria-label={film?.p.name ?? "Film"}>
        {film ? (
          <div>
            <video src={film.p.video} poster={`/portfolio/${film.img}.webp`} autoPlay muted playsInline loop controls />
            <p><strong>{film.p.name}</strong><button type="button" className="pk" onClick={shut}>Close</button></p>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
