import Link from "next/link";
import siteConfig from "@/site.config";

/** Sticky top bar. Solid background (no blur effect) — blur is a common cause of scroll lag on phones. */
export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="Home">
          <span className="logo-mark">{siteConfig.initials}</span>
          <span className="logo-name">{siteConfig.name}</span>
        </Link>
        <nav aria-label="Main" className="main-nav">
          <Link href="/#projects" className="nav-link">Projects</Link>
          <Link href="/#about" className="nav-link">About</Link>
          <Link href="/#contact" className="nav-link">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
