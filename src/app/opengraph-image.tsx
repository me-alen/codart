import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time. Mirrors the page's own world: bone on near-black,
 * the accent on the closing full stop, a hairline rule, and the mono footer.
 *
 * Values are literals rather than CSS variables — Satori resolves no custom
 * properties. Keep them in step with :root in globals.css when the accent locks.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 3,
            fontSize: 30,
            color: "#F0EDE6",
            fontWeight: 600,
          }}
        >
          {site.name}
          {/* Square dot, matching the wordmark component and /public/brand. */}
          <div
            style={{ display: "flex", width: 6, height: 6, backgroundColor: "#FF5A1F", marginBottom: 1 }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* Same words as the hero headline, broken by hand: Satori does not balance text. */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "#F0EDE6",
              fontWeight: 600,
            }}
          >
            <span>Custom software, built</span>
            <span style={{ display: "flex" }}>
              and run with
              <span style={{ color: "#FF5A1F", marginLeft: 20 }}>agents.</span>
            </span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#A8A49B",
              maxWidth: 900,
            }}
          >
            A small senior team for established companies. Agents do the
            groundwork; we make the decisions and keep it running.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", height: 1, backgroundColor: "#232323" }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 28,
              fontSize: 20,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#6B6862",
            }}
          >
            <span>{site.domain}</span>
            <span>{site.email}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
