import { ImageResponse } from "next/og";
import { PROFIL } from "@/data/profil";

export const alt = `${PROFIL.nom}, développeur fullstack`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#080b12",
          color: "#f4f6fa",
          borderBottom: "14px solid #3978ff",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#7ba7ff" }}>
          {PROFIL.metier.join("  /  ")}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 1 }}>
          <span>Ibrahim</span>
          <span>NGOU PARE</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#929bae" }}>
          {PROFIL.disponibilite}
        </div>
      </div>
    ),
    size,
  );
}
