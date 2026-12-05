import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap section">
      <p className="kicker">Missing card</p>
      <h1>That page is not on the shelf.</h1>
      <p>The year you asked for does not match a public page. Return to the shelf or the journal.</p>
      <p className="cluster">
        <Link className="btn btn-sepia" href="/">
          Home
        </Link>
        <Link className="btn btn-line" href="/shelf">
          Shelf
        </Link>
      </p>
    </main>
  );
}
