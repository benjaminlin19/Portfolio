"use client";
/**
 * Filter buttons + the grid of project tiles.
 * Filtering happens instantly in the browser — no page reload.
 * Categories come from the "categories:" list in each project's .md file.
 */
import { useState } from "react";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects, categories }) {
  const [active, setActive] = useState("All");
  const filters = ["All", ...categories];
  const shown =
    active === "All" ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="filter mono"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} project{shown.length === 1 ? "" : "s"}
      </p>

      {/* key={active} replays the quick fade when the filter changes */}
      <div className="grid" key={active}>
        {shown.map((p, i) => (
          <div className="grid-item" key={p.slug} style={{ "--i": i }}>
            <ProjectCard project={p} eager={active === "All" && i < 3} />
          </div>
        ))}
      </div>

      {shown.length === 0 && <p className="muted">No projects in this category yet.</p>}
    </>
  );
}
