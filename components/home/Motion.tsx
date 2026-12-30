"use client";

import { useEffect } from "react";

/** Brings each [data-r] block in once, when it is reached. */
export function Motion() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (all) => all.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    const watch = () => document.querySelectorAll("[data-r]:not([data-in])").forEach((el) => io.observe(el));
    watch();
    const fresh = new MutationObserver(watch); // blocks that are swapped in later, like the worry answers
    fresh.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); fresh.disconnect(); };
  }, []);
  return null;
}
