import Image from "next/image";
import { profile } from "@/content/site";

export function About() {
  return (
    <section id="about" className="section section-alt" aria-labelledby="about-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="about-title" className="h2 rv">
            About
          </h2>
        </div>
        <div className="path">
          <figure className="path-photo rv">
            <div className="bezel">
              <div className="bezel-core">
                <Image src={profile.portrait} alt={profile.portraitAlt} fill sizes="(min-width: 1069px) 480px, 100vw" className="cover" style={{ objectPosition: "50% 35%" }} />
              </div>
            </div>
            <figcaption className="caption">At ICPEEV 2024, Mahindra University.</figcaption>
          </figure>

          <div>
            <div className="timeline rv">
              <h3>Experience</h3>
              <ul>
                {profile.experience.map((e) => (
                  <li key={e.period + e.role}>
                    <p className="when">{e.period}</p>
                    <div>
                      <p className="what">{e.role}</p>
                      <p className="where">{e.org}</p>
                      <p className="detail">{e.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="timeline rv">
              <h3>Education</h3>
              <ul>
                {profile.education.map((e) => (
                  <li key={e.period + e.role}>
                    <p className="when">{e.period}</p>
                    <div>
                      <p className="what">{e.role}</p>
                      <p className="where">
                        {e.org}
                        {"note" in e && e.note ? `, ${e.note.toLowerCase()}` : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
