"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Media = { src: string; alt: string };

export default function ProjectMedia({ name, images, video }: { name: string; images: Media[]; video?: string }) {
  // Slide 0 is the video when there is one; then every screenshot.
  const slides: (Media & { video?: boolean })[] = video
    ? [{ src: video, alt: `${name}: screen recording`, video: true }, ...images]
    : images;
  const [open, setOpen] = useState<number | null>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);

  // Click-to-play only: nothing loads or plays until the visitor asks.
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    // Stop the card video when it scrolls away.
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); }, { threshold: 0 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  // Back (button, Esc, phone/browser Back) closes the viewer and leaves the page where it was.
  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return;
    const top0 = root.current?.getBoundingClientRect().top ?? 0;
    history.pushState({ ...(history.state ?? {}), pfViewer: true }, "");
    const onPop = () => setOpen(null);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      // return to exactly where the visitor was
      const back = () => { const t = root.current?.getBoundingClientRect().top; if (t !== undefined) window.scrollTo({ top: window.scrollY + t - top0, behavior: "instant" as ScrollBehavior }); };
      back(); requestAnimationFrame(back); setTimeout(back, 120);
    };
  }, [isOpen]);
  const close = useCallback(() => {
    if (history.state && history.state.pfViewer) history.back();
    else setOpen(null);
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + slides.length) % slides.length)), [slides.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const thumbs = video ? images.map((im, i) => ({ im, i: i + 1 })) : images.slice(1).map((im, i) => ({ im, i: i + 1 }));
  const cols = thumbs.length >= 4 ? "grid-cols-4" : thumbs.length === 3 ? "grid-cols-3" : thumbs.length === 2 ? "grid-cols-2" : "grid-cols-1";
  const current = open === null ? null : slides[open];

  return (
    <div ref={root} className="bg-night">
      {video ? (
        <div className="relative">
          <video
            ref={vid}
            src={video}
            poster={images[0]?.src}
            playsInline
            controls={playing}
            preload="none"
            onPlay={() => setPlaying(true)}
            aria-label={`${name}: screen recording of the real system`}
            className="aspect-[16/10] w-full bg-night object-cover object-left-top"
          />
          {!playing && (
            <button
              type="button"
              onClick={() => { setPlaying(true); vid.current?.play().catch(() => {}); }}
              aria-label={`Play the ${name} video`}
              className="group absolute inset-0 flex items-center justify-center bg-night/25 transition hover:bg-night/10"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink shadow-xl transition group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => { vid.current?.pause(); setOpen(0); }}
            className="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-cream backdrop-blur transition hover:bg-ink"
          >
            ▶ Watch large
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(0)} className="block w-full cursor-zoom-in" aria-label={`Enlarge: ${images[0].alt}`}>
          <Image src={images[0].src} alt={images[0].alt} width={1600} height={1000} sizes="(min-width: 768px) 560px, 100vw" className="aspect-[16/10] w-full object-cover object-left-top transition hover:opacity-90" />
        </button>
      )}
      {thumbs.length > 0 && (
        <div className={`grid gap-px bg-night ${cols}`}>
          {thumbs.map(({ im, i }) => (
            <button key={im.src} type="button" onClick={() => setOpen(i)} className="block cursor-zoom-in" aria-label={`Enlarge: ${im.alt}`}>
              <Image src={im.src} alt={im.alt} width={800} height={500} sizes="200px" className="h-24 w-full object-cover object-left-top transition hover:opacity-90" />
            </button>
          ))}
        </div>
      )}

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[100] flex flex-col bg-night/95 backdrop-blur-sm" onClick={close}>
          <div className="flex items-center justify-between gap-4 px-5 py-3 text-cream" onClick={(e) => e.stopPropagation()}>
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" onClick={close} className="shrink-0 rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-ink transition hover:bg-gold/90">← Back</button>
              <p className="truncate text-sm text-cream/80">
                <span className="font-semibold text-gold">{name}</span> · {current.alt}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-xs text-cream/60">{(open ?? 0) + 1} / {slides.length}</span>
              <button type="button" onClick={close} aria-label="Close" className="rounded-full bg-white/10 px-3 py-1 text-lg leading-none hover:bg-white/20">×</button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-16">
            {current.video ? (
              <video key={current.src} src={current.src} autoPlay controls playsInline className="h-auto max-h-[calc(100dvh-6.5rem)] w-auto max-w-[calc(100vw-2rem)] rounded-lg object-contain sm:max-w-[calc(100vw-9rem)]" onClick={(e) => e.stopPropagation()} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={current.src} src={current.src} alt={current.alt} className="h-auto max-h-[calc(100dvh-6.5rem)] w-auto max-w-[calc(100vw-2rem)] rounded-lg object-contain sm:max-w-[calc(100vw-9rem)]" onClick={(e) => e.stopPropagation()} />
            )}
            {slides.length > 1 && (
              <>
                <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-cream hover:bg-white/20 sm:left-4">‹</button>
                <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-cream hover:bg-white/20 sm:right-4">›</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
