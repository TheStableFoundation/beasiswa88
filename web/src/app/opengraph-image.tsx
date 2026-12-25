import { ImageResponse } from "next/og";
import { BIRD_PATH } from "@/components/brand-mark";

export const alt = "Beasiswa88: 88 hari menuju beasiswamu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 90,
          background: "#f5502d",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
          <div style={{ fontSize: 96, lineHeight: 1.05 }}>
            88 hari menuju beasiswamu.
          </div>
          <div style={{ marginTop: 40, fontSize: 40, color: "#111729" }}>
            Beasiswa88
          </div>
        </div>
        <svg width="300" height="400" viewBox="10 0 52 62">
          <circle cx="28" cy="21" r="12" fill="none" stroke="#fff" strokeWidth="5" />
          <circle cx="28" cy="46" r="13" fill="none" stroke="#fff" strokeWidth="5" />
          <path d={BIRD_PATH} fill="#111729" transform="translate(30 1) scale(.78)" />
        </svg>
      </div>
    ),
    size,
  );
}
