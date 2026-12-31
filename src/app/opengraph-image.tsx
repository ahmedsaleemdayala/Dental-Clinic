import { ImageResponse } from "next/og";

export const alt = "BrightSmile Dental, a fictional dental clinic";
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
          justifyContent: "center",
          padding: 96,
          background: "#eef7f6",
          borderBottom: "28px solid #ffd166",
          color: "#12333a",
        }}
      >
        <div style={{ fontSize: 104, color: "#0b6b6f" }}>BrightSmile Dental</div>
        <div style={{ fontSize: 44, marginTop: 28 }}>
          Find a dental service and request an appointment
        </div>
        <div style={{ fontSize: 32, marginTop: 28, color: "#47626a" }}>
          A fictional clinic for demonstration
        </div>
      </div>
    ),
    size,
  );
}
