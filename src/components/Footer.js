import siteConfig from "@/site.config";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="mono muted">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <SocialLinks compact />
      </div>
    </footer>
  );
}
