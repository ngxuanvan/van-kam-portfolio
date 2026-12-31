import Link from "next/link";

export default function Missing() {
  return (
    <section>
      <h2>
        404 <em>Page not found.</em>
      </h2>
      <Link className="btn" href="/">
        Văn · Home
      </Link>
    </section>
  );
}
