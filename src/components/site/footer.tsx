import Link from "next/link";
import { navigation, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cols">
          <div>
            <p className="footer-title">{site.name}</p>
            <p className="small" style={{ maxWidth: "36ch" }}>
              {site.role} at {site.affiliation}. {site.availability}.
            </p>
          </div>
          <div>
            <h2 className="footer-title">Site</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-title">Elsewhere</h2>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>Email</a>
              </li>
              {site.socials.map((s) => (
                <li key={s.id}>
                  <a href={s.href} rel="me noopener noreferrer" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footer-mark" aria-hidden>
          Natham
        </p>
        <div className="footer-legal tiny">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Built with Next.js and hosted on GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
