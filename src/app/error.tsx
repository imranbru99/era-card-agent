"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="wrap section">
      <p className="kicker">Shelf</p>
      <h1>This page did not open.</h1>
      <p>Cards already on the shelf stay there. The filed count changes only when READ_COUNT runs.</p>
      <button className="btn btn-sepia" type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
