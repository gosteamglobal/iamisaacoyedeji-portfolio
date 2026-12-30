"use client";

import { useEffect } from "react";
import ProjectMedia from "@/components/ProjectMedia";
import { projects } from "@/lib/profile";
import { openNotes } from "./open";

/** The full story of every project. Each one opens over the page, so you never lose your place. */
export function Notes() {
  useEffect(() => {
    const go = () => openNotes(location.hash.slice(1)); // /portfolio#agent-os opens that project
    go();
    addEventListener("hashchange", go);
    return () => removeEventListener("hashchange", go);
  }, []);
  return (
    <>
      {projects.map((p) => (
        <dialog
          key={p.slug}
          id={`notes-${p.slug}`}
          className="notes"
          aria-label={p.name}
          onCancel={(e) => { if (history.state?.pfViewer) e.preventDefault(); }}
          onClose={(e) => e.currentTarget.querySelectorAll("video").forEach((v) => v.pause())}
        >
          <div className="notes-in">
            <header><h2>{p.name}</h2><form method="dialog"><button className="pk">Close</button></form></header>
            <div className="notes-two">
            <div className="notes-side">
            <p className="notes-one">{p.oneLine}</p>
            {p.images ? <div className="notes-pics"><ProjectMedia name={p.name} images={p.images} video={p.video} /></div> : null}
            {p.impact ? <dl>{p.impact.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl> : null}
            </div>
            <div>
            <h3>The problem</h3>
            <p>{p.problem}</p>
            <h3>What I built</h3>
            <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
            <h3>Built with</h3>
            <p>{p.stack.join(", ")}</p>
            {p.note ? <p className="notes-small">{p.note}</p> : null}
            <div className="stop-keys">
              {p.link ? <a className="pk" href={p.link} rel="noopener">{p.linkLabel ?? "See it live"}</a> : null}
              {p.slug === "gosteam-os" ? <a className="pk" href="#case-study" onClick={(e) => e.currentTarget.closest("dialog")?.close()}>Read the case study</a> : null}
            </div>
            </div>
            </div>
          </div>
        </dialog>
      ))}
    </>
  );
}
