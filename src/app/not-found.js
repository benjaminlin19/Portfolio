import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container hero">
      <p className="eyebrow mono">// Error 404</p>
      <h1 className="hero-title">Signal lost.</h1>
      <p className="hero-intro">That page doesn&apos;t exist.</p>
      <Link href="/" className="btn">← Back home</Link>
    </section>
  );
}
