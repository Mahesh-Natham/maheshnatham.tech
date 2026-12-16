import { profile } from "@/content/site";

export function Toolkit() {
  return (
    <section className="section section-alt" aria-labelledby="tools-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="tools-title" className="h3 rv">
            Toolkit
          </h2>
        </div>
        <ul className="tools">
          {profile.tools.map((t, i) => (
            <li key={t.title} className="rv" style={{ ["--i" as string]: i % 3 }}>
              <h3>{t.title}</h3>
              <p>{t.items.join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
