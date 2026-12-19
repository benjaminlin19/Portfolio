/**
 * Home page: intro, projects grid (with filters), about, contact.
 * Text comes from src/site.config.js; projects come from content/projects/.
 */
import siteConfig from "@/site.config";
import { getAllProjects, getAllCategories } from "@/lib/projects";
import ProjectGrid from "@/components/ProjectGrid";
import SocialLinks from "@/components/SocialLinks";

export default function Home() {
  const projects = getAllProjects();
  const categories = getAllCategories(projects);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero container">
        <p className="eyebrow mono">
          <span className="accent-dot" aria-hidden="true" /> {siteConfig.tagline}
        </p>
        <h1 className="hero-title load-in">{siteConfig.name}</h1>
        <p className="hero-intro load-in" style={{ "--d": "80ms" }}>
          {siteConfig.intro}
        </p>
        <div className="load-in" style={{ "--d": "160ms" }}>
          <SocialLinks />
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="section container">
        <header className="section-head" data-reveal>
          <p className="eyebrow mono">// Systems</p>
          <h2 className="section-title">Projects</h2>
        </header>
        <ProjectGrid projects={projects} categories={categories} />
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="section container about">
        <header className="section-head" data-reveal>
          <p className="eyebrow mono">// Profile</p>
          <h2 className="section-title">About</h2>
        </header>
        <div className="about-grid">
          <div className="prose" data-reveal>
            {siteConfig.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className="skills" data-reveal>
            {Object.entries(siteConfig.skills).map(([group, list]) => (
              <div key={group} className="skills-row">
                <dt className="mono">{group}</dt>
                <dd>{list.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="section container contact" data-reveal>
        <p className="eyebrow mono">// Contact</p>
        <h2 className="section-title">Let&apos;s talk hardware.</h2>
        <p className="muted contact-text">
          Open to internships and research. The fastest way to reach me is email.
        </p>
        <SocialLinks />
      </section>
    </>
  );
}
