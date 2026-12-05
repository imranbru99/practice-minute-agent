import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#3a261c",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 18, height: 14, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ height: 1, background: "#fbf6ec" }} />
          <div style={{ height: 1, background: "#fbf6ec" }} />
          <div style={{ height: 1, background: "#fbf6ec" }} />
          <div style={{ height: 1, background: "#fbf6ec" }} />
          <div style={{ height: 1, background: "#fbf6ec" }} />
        </div>
      </div>
    ),
    size,
  );
}
