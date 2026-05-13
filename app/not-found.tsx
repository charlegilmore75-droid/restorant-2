import Link from "next/link";

export default function RootNotFound() {
  return (
    <html>
      <body>
        <div style={{ textAlign: "center", padding: "80px 20px", fontFamily: "sans-serif" }}>
          <h1 style={{ fontSize: "4rem", color: "#C9A84C", marginBottom: "1rem" }}>404</h1>
          <p style={{ color: "#666", marginBottom: "2rem" }}>Page not found</p>
          <a href="/en" style={{ background: "#C9A84C", color: "white", padding: "12px 32px", borderRadius: "50px", textDecoration: "none", fontWeight: "600" }}>
            Go Home
          </a>
        </div>
      </body>
    </html>
  );
}
