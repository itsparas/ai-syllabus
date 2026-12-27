"use client";

import { useEffect } from "react";

/** Marks the rail link of the section currently on screen. */
export function SectionSpy({ ids }: { ids: string[] }) {
  useEffect(() => {
    if (ids.length < 2 || !("IntersectionObserver" in window)) return;
    const links = new Map<string, Element[]>();
    ids.forEach((id) => links.set(id, Array.from(document.querySelectorAll(`.section-list a[href="#${id}"]`))));
    const mark = (active: string) => {
      links.forEach((els, id) => els.forEach((el) => el.toggleAttribute("data-active", id === active)));
    };
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        const first = ids.find((id) => visible.has(id));
        if (first) mark(first);
      },
      { rootMargin: "-10% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    mark(ids[0]);
    return () => io.disconnect();
  }, [ids]);
  return null;
}
