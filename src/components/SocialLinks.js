import siteConfig from "@/site.config";

/** Email / LinkedIn / GitHub / Résumé links, pulled from site.config.js. */
export default function SocialLinks({ compact = false }) {
  const { email, linkedin, github, resume } = siteConfig.links;
  const items = [
    email && { label: "Email", href: `mailto:${email}` },
    linkedin && { label: "LinkedIn", href: linkedin },
    github && { label: "GitHub", href: github },
    resume && { label: "Résumé", href: resume },
  ].filter(Boolean);

  return (
    <ul className={compact ? "social social--compact" : "social"}>
      {items.map((item) => {
        const external = item.href.startsWith("http");
        return (
          <li key={item.label}>
            <a
              href={item.href}
              className={compact ? "u-link mono" : "btn"}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              {item.label}
              {!compact && <span aria-hidden="true"> ↗</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
