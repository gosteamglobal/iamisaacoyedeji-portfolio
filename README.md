# iamisaacoyedeji.com: portfolio and CV

Source for the portfolio and CV pages at **[iamisaacoyedeji.com/portfolio](https://iamisaacoyedeji.com/portfolio)**.

Built by Isaac Oyedeji, full-stack software engineer. Everything a recruiter sees on the page
comes from one typed data file, so the portfolio, the CV and the project cards never disagree.

## What's in it

- **One source of truth:** `lib/profile.ts` holds the profile, skills and every project
  (problem, what was built, stack, impact numbers, media). Pages only render it.
- **A gallery you walk through** (`components/three/gallery.ts`, `components/portfolio/Walk.tsx`): the
  scroll moves a camera along a lit Three.js hall. Only the rooms near you are drawn, the picture
  softens on slow phones, and the hall rests when it is off screen. Without WebGL, or with reduced
  motion, the same words and pictures are a plain page.
- **Tap a tool** (`components/portfolio/Everything.tsx`): filters every project by what it was built with.
- **A case study with moving pictures** (`components/portfolio/Case.tsx`): each decision is shown in CSS only.
- **Click-to-play demo videos** (`components/ProjectMedia.tsx`): the full films never autoplay or
  download until clicked (`preload="none"` plus a poster image). Videos pause when scrolled
  off screen (IntersectionObserver).
- **Full-screen viewer that respects the Back button:** opening it pushes a history entry, so the
  browser Back button, Esc, × or "← Back" all close it and return you to the exact scroll position.
  It sizes media to the viewport (`dvh`), so it fits phones and short laptop screens.
- **Printable A4 CV** (`app/cv`), built from the same data and printed to PDF.
- Static output: every page is prerendered, with `next/image` for responsive images.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Three.js · Tailwind CSS 4 · Vercel

## Run it

```bash
npm install
npm run dev      # http://localhost:3005
```

## Layout

| Path | What it is |
| --- | --- |
| `app/portfolio/page.tsx` | Portfolio: the gallery, all work, case study, skills |
| `components/portfolio/` | The gallery page, project notes, list and case study |
| `components/three/` | The 3D hall and the objects in it |
| `app/cv/page.tsx` | One-page printable CV |
| `components/ProjectMedia.tsx` | Video, gallery and full-screen viewer |
| `components/PortfolioChrome.tsx` | Header and footer |
| `lib/profile.ts` | All profile and project data |
| `public/portfolio/` | Screenshots and short silent screen recordings |

The demo videos and screenshots show real production systems. They contain no children's faces
or names, and no client data.

© Isaac Oyedeji. The code may be read and learned from. The photos, videos and written content
are not licensed for reuse.
