import Link from "next/link";
import { Mark } from "@/components/Logo";
import { profile } from "@/lib/profile";

/**
 * Header and footer for the portfolio and CV. Built for recruiters: nothing here
 * leads away to the product site, sign-ups or sales pages.
 */
export function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-40 bg-ink">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/portfolio" className="flex items-center gap-3 text-cream" aria-label="Isaac Oyedeji, portfolio">
          <Mark id="pfh" className="h-9 w-auto" gold="#D4AF37" letters="#F5F0E6" />
          <span className="hidden font-display text-lg sm:inline">Isaac Oyedeji</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-cream/75">
          <Link href="/portfolio#more" className="hidden hover:text-gold sm:inline">All work</Link>
          <Link href="/portfolio#case-study" className="hidden hover:text-gold sm:inline">Case study</Link>
          <Link href="/cv" className="hover:text-gold">CV</Link>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 items-center rounded-xl bg-gold px-4 font-semibold text-ink transition hover:bg-gold-soft"
          >
            Email me
          </a>
        </nav>
      </div>
    </header>
  );
}

export function PortfolioFooter() {
  const year = new Date().getFullYear();
  const explore = [
    ["Walk the gallery", "/portfolio#work"],
    ["GO STEAM OS case study", "/portfolio#case-study"],
    ["All work in one list", "/portfolio#more"],
    ["Skills", "/portfolio#skills"],
    ["CV", "/cv"],
  ];
  return (
    <footer className="bg-ink text-cream/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1.1fr]">
        <div>
          <Link href="/portfolio" className="flex items-center gap-3 text-cream" aria-label="Isaac Oyedeji, portfolio">
            <Mark id="pff" className="h-10 w-auto" gold="#D4AF37" letters="#F5F0E6" />
            <span className="font-display text-xl">Isaac Oyedeji</span>
          </Link>
          <p className="mt-6 font-display text-3xl text-cream">Let&apos;s build something.</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Full-stack, AI and automation engineer. I build systems that run real businesses, from the database to the screen.
          </p>
          <p className="mt-5 flex max-w-sm gap-2.5 text-sm leading-relaxed text-cream">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
            <span>Available now for contract and part-time work, with flexible hours.</span>
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {explore.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-gold">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Contact</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center rounded-xl bg-white/10 px-4 font-semibold text-cream transition hover:bg-gold hover:text-ink">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} rel="noopener" className="inline-flex min-h-11 items-center rounded-xl bg-white/10 px-4 font-semibold text-cream transition hover:bg-gold hover:text-ink">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} rel="noopener" className="inline-flex min-h-11 items-center rounded-xl bg-white/10 px-4 font-semibold text-cream transition hover:bg-gold hover:text-ink">
                GitHub
              </a>
            </li>
            <li>UTC+1 · full overlap with UK and EU working hours</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft"
            >
              Email me
            </a>
            <a
              href="/Isaac-Oyedeji-CV.pdf"
              className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-white/15 hover:text-gold"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-cream/50 sm:flex-row sm:justify-between">
          <p>© {year} Isaac Oyedeji. All rights reserved.</p>
          <p>Designed, built and shipped by me with Next.js, deployed on Vercel.</p>
        </div>
      </div>
    </footer>
  );
}
