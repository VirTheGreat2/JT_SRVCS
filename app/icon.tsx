import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
          borderRadius: "6px",
          borderBottom: "3px solid #e4e4e7",
          color: "#ffffff",
          fontSize: 16,
          fontWeight: 800,
          fontFamily: "sans-serif",
          letterSpacing: "-0.06em",
        }}
      >
        JT
      </div>
    ),
    {
      ...size,
    }
  );
}
