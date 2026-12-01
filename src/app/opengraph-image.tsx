import { ImageResponse } from "next/og";

export const alt =
  "Samu uszkár kisplasztika névvel és a III. Fehérpart kupa díjsorozata – Personal Awards Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#090908",
          color: "#f3eee4",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#c4a574",
          }}
        >
          Personal Awards Studio
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div
            style={{
              fontSize: 52,
              lineHeight: 1.12,
              letterSpacing: -1.2,
            }}
          >
            Kutyaszobor névvel és egyedi díj az alkalomhoz
          </div>
          <div style={{ marginTop: 24, fontSize: 26, color: "#8f8a80" }}>
            Állatportré · egyedi kupa · érem · Budapest
          </div>
        </div>
      </div>
    ),
    size,
  );
}
