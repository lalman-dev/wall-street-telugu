import { ImageResponse } from "next/og";

export const alt = "Wall Street Telugu | Trade With Strategy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        color: "#eae7e0",
        background:
          "radial-gradient(70% 90% at 88% 15%, rgba(198,161,91,0.30), #080909 68%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            border: "2px solid #c6a15b",
            color: "#e1c786",
            fontSize: 38,
          }}
        >
          W
        </div>
        <div
          style={{
            display: "flex",
            marginLeft: 24,
            fontSize: 26,
            letterSpacing: 10,
            color: "#eae7e0",
          }}
        >
          WALL STREET&nbsp;
          <span style={{ color: "#c6a15b" }}>TELUGU</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 56,
          fontSize: 96,
          lineHeight: 1.05,
          fontWeight: 500,
        }}
      >
        <div style={{ display: "flex" }}>
          Trade with&nbsp;<span style={{ color: "#e1c786" }}>strategy.</span>
        </div>
        <div style={{ display: "flex" }}>
          Grow with&nbsp;<span style={{ color: "#e1c786" }}>discipline.</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          marginTop: 48,
          fontSize: 22,
          letterSpacing: 8,
          color: "#92918d",
        }}
      >
        TRADING • EDUCATION • MARKET INSIGHTS
      </div>
    </div>,
    { ...size },
  );
}
