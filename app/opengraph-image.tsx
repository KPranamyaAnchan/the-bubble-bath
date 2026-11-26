import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Preview card shown when a link to the site is shared (WhatsApp, Instagram, Facebook, etc.).
export const alt = "The Bubble Bath: dog grooming salon in Whitefield, Bengaluru";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asDataUrl = async (file: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), "public/images", file))).toString("base64")}`;

export default async function Image() {
  const [logo, puppy] = await Promise.all([asDataUrl("logo.png"), asDataUrl("bubble-bath-puppy-transparent.png")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff0b3", position: "relative" }}>
        {/* pink blob behind the puppy */}
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 60,
            width: 470,
            height: 520,
            background: "#f7c8dc",
            borderRadius: "48%",
            transform: "rotate(-18deg)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 720 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs plain <img> */}
          <img src={logo} width={110} height={110} alt="" />
          <div style={{ marginTop: 28, fontSize: 76, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.05 }}>
            The Bubble Bath
          </div>
          <div style={{ marginTop: 18, fontSize: 34, color: "#4a4540" }}>Dog grooming salon & pet store</div>
          <div style={{ marginTop: 6, fontSize: 34, color: "#a8325e", fontWeight: 600 }}>Whitefield, Bengaluru</div>
          <div
            style={{
              marginTop: 36,
              display: "flex",
              alignSelf: "flex-start",
              background: "#ffd60a",
              borderRadius: 999,
              padding: "14px 30px",
              fontSize: 28,
              fontWeight: 700,
              color: "#1a1a1a",
            }}
          >
            Fresh coats, happy tails.
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs plain <img> */}
        <img src={puppy} width={400} height={600} alt="" style={{ position: "absolute", right: 80, bottom: -20 }} />
      </div>
    ),
    size,
  );
}
