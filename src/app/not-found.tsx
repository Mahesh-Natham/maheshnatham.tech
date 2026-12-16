import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head" style={{ flex: 1, paddingBottom: "var(--section)" }}>
      <div className="wrap">
        <p className="small">Page not found</p>
        <h1 className="display" style={{ marginTop: "var(--s3)" }}>
          There’s nothing at this address.
        </h1>
        <p className="lead">The link may be out of date. The home page lists everything that is here.</p>
        <div className="actions" style={{ marginTop: "var(--s6)" }}>
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/work/" className="btn btn-quiet">
            See all projects
          </Link>
        </div>
      </div>
    </section>
  );
}
