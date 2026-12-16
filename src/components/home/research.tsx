import { research } from "@/content/site";

export function Research() {
  const papers = research.filter((r) => r.kind === "paper");
  const patents = research.filter((r) => r.kind === "patent");

  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="wrap">
        <div className="section-head split">
          <h2 id="research-title" className="h2 rv">
            Research
          </h2>
          <p className="lead rv">
            {papers.length} IEEE papers and {patents.length} Indian patents on inverter control, GaN gate drive, power converters and EV charging.
          </p>
        </div>

        <ul className="pubs">
          {[...papers, ...patents].map((r, i) => (
            <li key={r.title} className="pub rv" style={{ ["--i" as string]: i % 2 }}>
              <p className="pub-kind">
                {r.kind === "paper" ? "Paper" : "Patent"}
                <span>{r.year}</span>
              </p>
              <div>
                <h3 className="pub-title">{r.title}</h3>
                <p className="pub-venue">{r.venue}</p>
                {r.authors ? <p className="pub-venue">{r.authors}</p> : null}
                <p className="pub-meta">
                  <span className={`pill ${r.status === "Granted" ? "pill-accent" : ""}`}>{r.status}</span>
                  {r.credit ? <span className="pill">{r.credit}</span> : null}
                  {r.doi ? <span className="pill">DOI {r.doi}</span> : null}
                </p>
              </div>
              {r.link ? (
                <a href={r.link} className="btn btn-quiet pub-action" target="_blank" rel="noopener noreferrer">
                  Read the paper
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
