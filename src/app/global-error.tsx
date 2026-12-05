"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#f3ecdf", color: "#2b2118", fontFamily: "Georgia, serif" }}>
        <main id="main" style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase", color: "#8c6840" }}>Practice Minute</p>
          <h1>The stand could not open.</h1>
          <p>{error.message || "A root error stopped the page."}</p>
          <button type="button" onClick={() => reset()} style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
