"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#f3e6d0", color: "#3b2a1a", fontFamily: "Georgia, serif" }}>
        <main style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase" }}>Era Card</p>
          <h1>The shelf could not be drawn.</h1>
          <p>Reload the page. Saved cards remain in the desk database.</p>
          <button type="button" onClick={reset} style={{ padding: "0.5rem 1rem" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
