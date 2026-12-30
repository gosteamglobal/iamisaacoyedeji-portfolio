"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { projects } from "@/lib/profile";
import { openNotes } from "./open";

/** "Next.js 16" and "Next.js" are the same tool to a visitor. */
const plain = (s: string) => s.replace(/ \(.*\)$/, "").replace(/^(Next\.js|React|Tailwind) \d+$/, "$1").replace(/^React Three Fiber$/, "Three.js").replace(/^Apps Script$/, "Google Apps Script");

/** Every project in one list. Tap a tool and only the work that uses it stays. */
export function Everything() {
  const [tool, setTool] = useState<string | null>(null);
  const tools = useMemo(() => {
    const n = new Map<string, number>();
    projects.forEach((p) => new Set(p.stack.map(plain)).forEach((s) => n.set(s, (n.get(s) ?? 0) + 1)));
    return [...n].filter(([, c]) => c > 1).sort((a, b) => b[1] - a[1]);
  }, []);
  const uses = (p: (typeof projects)[number]) => !tool || p.stack.some((s) => plain(s) === tool);
  const count = projects.filter(uses).length;
  return (
    <section id="more" className="all">
      <div className="all-in">
        <h2>Tap a tool. See where I used it.</h2>
        <div className="tools" role="group" aria-label="Filter by tool">
          <button type="button" aria-pressed={!tool} onClick={() => setTool(null)}>Everything</button>
          {tools.map(([t]) => <button key={t} type="button" aria-pressed={tool === t} onClick={() => setTool(tool === t ? null : t)}>{t}</button>)}
        </div>
        <p className="all-count" aria-live="polite">{tool ? `${count} of ${projects.length} projects use ${tool}.` : `${projects.length} projects. Open any one for the full story.`}</p>
        <ul className="rows">
          {projects.map((p, i) => (
            <li key={p.slug} data-out={!uses(p) || undefined} inert={!uses(p)} style={{ order: uses(p) ? i : i + projects.length }}>
              <button type="button" onClick={() => openNotes(p.slug)}>
                <span className="row-pic">{p.images ? <Image src={p.images[0].src} alt="" fill sizes="(min-width: 900px) 360px, 45vw" /> : null}</span>
                <span className="row-words"><b>{p.name}</b><span>{p.kind}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
