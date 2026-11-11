import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#090908",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            color: "#c4a574",
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "7px solid transparent",
              borderRight: "7px solid transparent",
              borderBottom: "9px solid #c4a574",
            }}
          />
          <div style={{ width: 6, height: 8, background: "#c4a574" }} />
          <div style={{ width: 16, height: 3, background: "#c4a574", marginTop: 1 }} />
          <div style={{ width: 20, height: 3, background: "#c4a574", marginTop: 1 }} />
        </div>
      </div>
    ),
    size,
  );
}
