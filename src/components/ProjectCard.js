import Link from "next/link";
import Image from "next/image";

/**
 * One tall photo tile in the projects grid.
 * No cover photo yet? (cover: "" in the project's .md file) -> shows an empty placeholder.
 */
export default function ProjectCard({ project, eager = false }) {
  const num = String(project.number).padStart(2, "0");
  return (
    <Link href={`/projects/${project.slug}`} className="card">
      <div className="card-media">
        {project.cover ? (
          <Image
            src={project.cover}
            alt={`${project.title} photo`}
            fill
            // Tells the browser how wide the photo really appears, so phones
            // download a small version instead of the full-size file.
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
          />
        ) : (
          <div className="card-placeholder" aria-hidden="true">
            <span className="mono">PHOTO</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <span className="card-num mono">{num}</span>
        <h3 className="card-title">
          {/* .u-draw = the yellow underline that draws in on hover and out on leave */}
          <span className="u-draw">{project.title}</span>
        </h3>
        <ul className="tags" aria-label="Skills">
          {project.skills.map((s) => (
            <li key={s} className="tag mono">{s}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
