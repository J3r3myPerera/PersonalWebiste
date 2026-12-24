import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Jeremy Perera, software engineer and researcher with First Class Honours";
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
          backgroundColor: "#eceff3",
          color: "#151a21",
          padding: 80,
          fontFamily: "Hanken",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 70,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
          }}
        >
          <span>Jeremy Perera</span>
          <span style={{ color: "#1f4bd8" }}>Software engineer and researcher</span>
        </div>
        <span style={{ fontSize: 34 }}>
          First Class Honours, BEng Software Engineering
        </span>
      </div>
    ),
    { ...size, fonts: [{ name: "Hanken", data: font, weight: 500 }] },
  );
}
