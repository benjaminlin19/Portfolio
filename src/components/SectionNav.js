"use client";
/**
 * The section menu on project pages (Problem, Goals, Math, ...).
 *  - Desktop: sticky vertical list on the left that stays visible while scrolling.
 *  - Phone: turns into a sticky, sideways-scrolling bar under the header.
 * The section you're reading is highlighted in yellow ("scrollspy").
 */
import { useEffect, useRef, useState } from "react";

export default function SectionNav({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const listRef = useRef(null);

  // Watch which section is in the reading zone (upper part of the screen)
  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          // the one closest to the top wins
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [sections]);

  // On phones, slide the sideways bar so the active item is visible.
  // (Sets scrollLeft directly so the page itself never jumps.)
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector(`[data-id="${activeId}"]`);
    if (!list || !item || list.scrollWidth <= list.clientWidth) return;
    const target = item.offsetLeft - list.clientWidth / 2 + item.clientWidth / 2;
    list.scrollTo({ left: target, behavior: "smooth" });
  }, [activeId]);

  return (
    <nav className="section-nav" aria-label="Sections on this page">
      <p className="section-nav-label mono">Contents</p>
      <ol ref={listRef}>
        {sections.map((s, i) => (
          <li key={s.id} data-id={s.id}>
            <a
              href={`#${s.id}`}
              className={activeId === s.id ? "is-active" : undefined}
              aria-current={activeId === s.id ? "true" : undefined}
              onClick={() => setActiveId(s.id)}
            >
              <span className="mono sn-num">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
