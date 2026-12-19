/**
 * Full-screen opening section: background photo, your name + tagline in the
 * middle, and a bouncing arrow that scrolls down to the projects.
 *
 * Photo: put it in /public/images/ and set heroImage in src/site.config.js.
 * No photo yet? It shows a dark grid placeholder instead.
 */
import Image from "next/image";
import siteConfig from "@/site.config";
import { withBasePath } from "@/lib/projects";

export default function Hero() {
  const photo = siteConfig.heroImage ? withBasePath(siteConfig.heroImage) : "";
  // Which part of the photo stays visible when it's cropped (phones crop the sides a lot).
  // "center 40%" = horizontally centered, a bit above the middle vertically.
  const focus = siteConfig.heroImagePosition || "center 40%";

  return (
    <section id="hero" className="hero-full">
      {photo ? (
        <Image
          src={photo}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high" // first thing people see -> load it first
          className="hero-photo"
          style={{ objectPosition: focus }}
        />
      ) : (
        <div className="card-placeholder hero-placeholder" aria-hidden="true" />
      )}

      {/* Dark gradient on top of the photo so white text is always readable */}
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-content">
        <h1 className="hero-name load-in">{siteConfig.name}</h1>
        <p className="hero-tagline load-in" style={{ "--d": "120ms" }}>
          {siteConfig.tagline}
        </p>
      </div>

      {/* The bouncing "scroll down" arrow */}
      <a href="#projects" className="scroll-cue" aria-label="Scroll to projects">
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path
            d="M4 8.5 12 16.5 20 8.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="square"
          />
        </svg>
      </a>
    </section>
  );
}
