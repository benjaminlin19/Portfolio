"use client";
/**
 * Sticky top bar.
 * On the home page it starts see-through, floating over the hero photo, and
 * turns solid black once you scroll past the photo. Other pages: always solid.
 * (Uses IntersectionObserver, not a scroll listener, so it costs nothing while scrolling.)
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import siteConfig from "@/site.config";

export default function Header() {
  const pathname = usePathname();
  const [overHero, setOverHero] = useState(pathname === "/");

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero || !("IntersectionObserver" in window)) {
      setOverHero(false);
      return;
    }
    // "Over the hero" = the hero is still visible just below the header bar
    const io = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <header className={overHero ? "site-header is-transparent" : "site-header"}>
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="Home">
          <span className="logo-mark">{siteConfig.initials}</span>
          <span className="logo-name">{siteConfig.name}</span>
        </Link>
        <nav aria-label="Main" className="main-nav">
          <Link href="/#about" className="nav-link">About</Link>
          <Link href="/#projects" className="nav-link">Projects</Link>
          <Link href="/#contact" className="nav-link">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
