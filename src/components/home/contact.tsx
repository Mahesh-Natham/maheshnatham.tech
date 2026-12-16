import { site } from "@/content/site";
import { CopyEmail } from "@/components/site/copy-email";

export function Contact() {
  return (
    <section id="contact" className="section section-alt contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="h2 rv">
          Let’s talk power electronics.
        </h2>
        <p className="lead rv">{site.availability}. Based in India, on India Standard Time.</p>
        <div className="actions rv">
          <a href={`mailto:${site.email}`} className="btn btn-primary">
            Email {site.email}
          </a>
          <CopyEmail email={site.email} />
        </div>
        <p className="socials rv">
          {site.socials.map((s) => (
            <a key={s.id} href={s.href} target="_blank" rel="me noopener noreferrer">
              {s.label}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
