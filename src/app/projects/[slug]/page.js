/**
 * Template used for EVERY project page (/projects/whatever).
 * You normally never edit this — you edit the project's .md file instead.
 */
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import "katex/dist/katex.min.css"; // styles for math (only loaded on project pages)
import { getAllProjects, getProject } from "@/lib/projects";
import SectionNav from "@/components/SectionNav";

// Build every project page ahead of time -> instant loads, nothing computed per visit.
export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false; // unknown URLs -> 404 page

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  // previous / next project links at the bottom
  const all = getAllProjects();
  const i = all.findIndex((p) => p.slug === slug);
  const prev = all[i - 1];
  const next = all[i + 1];
  const num = String(project.number).padStart(2, "0");

  const facts = [
    ["Role", project.role],
    ["Timeline", project.timeline],
    ["Status", project.status],
  ].filter(([, v]) => v);

  return (
    <article className="project">
      {/* ---------- TOP OF PAGE ---------- */}
      <header className="project-hero container">
        <Link href="/#projects" className="back mono">← All projects</Link>
        <p className="eyebrow mono">
          <span className="accent-dot" aria-hidden="true" /> Project {num}
        </p>
        <h1 className="project-title load-in">{project.title}</h1>
        {project.summary && (
          <p className="hero-intro load-in" style={{ "--d": "80ms" }}>{project.summary}</p>
        )}

        <div className="project-meta load-in" style={{ "--d": "140ms" }}>
          {facts.length > 0 && (
            <dl className="facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="tags" aria-label="Skills">
            {project.skills.map((s) => (
              <li key={s} className="tag mono">{s}</li>
            ))}
          </ul>
          {project.links.length > 0 && (
            <ul className="social">
              {project.links.map((l) => (
                <li key={l.url}>
                  <a className="btn" href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="project-cover">
          {project.cover ? (
            <Image
              src={project.cover}
              alt={`${project.title} cover photo`}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              loading="eager"
              fetchPriority="high"
            />
          ) : (
            <div className="card-placeholder" aria-hidden="true">
              <span className="mono">COVER PHOTO</span>
            </div>
          )}
        </div>
      </header>

      {/* ---------- BODY: sticky menu + sections ---------- */}
      <div className="project-layout container">
        <SectionNav sections={project.sections.map(({ id, title }) => ({ id, title }))} />
        <div className="project-sections">
          {project.sections.map((s, idx) => (
            <section key={s.id} id={s.id} className="project-section" data-reveal>
              <h2 className="ps-title">
                <span className="mono ps-num">{String(idx + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
            </section>
          ))}

          <nav className="pager" aria-label="More projects">
            {prev ? (
              <Link href={`/projects/${prev.slug}`} className="pager-link">
                <span className="mono muted">← Previous</span>
                <span className="u-draw">{prev.title}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/projects/${next.slug}`} className="pager-link pager-next">
                <span className="mono muted">Next →</span>
                <span className="u-draw">{next.title}</span>
              </Link>
            ) : <span />}
          </nav>
        </div>
      </div>
    </article>
  );
}
