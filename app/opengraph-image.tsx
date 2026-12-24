import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Jeremy Perera, software engineer at IFS and First Class Honours graduate";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // The image renderer cannot read woff2 or variable fonts.
  const font = await readFile(join(process.cwd(), "app/fonts/og-medium.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          color: "#19191b",
          padding: 80,
          fontFamily: "Hanken",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 84,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
          }}
        >
          <span>Jeremy Perera</span>
          <span style={{ color: "#5f5f66" }}>Software engineer at IFS</span>
        </div>
        <span style={{ fontSize: 34 }}>
          First Class Honours, BEng Software Engineering
        </span>
      </div>
    ),
    { ...size, fonts: [{ name: "Hanken", data: font, weight: 500 }] },
  );
}
