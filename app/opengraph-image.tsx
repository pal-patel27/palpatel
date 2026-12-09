import { ImageResponse } from "next/og";
import { LaptopPenguin, SuitPenguin } from "@/components/penguins";
import { site } from "@/data/content";

export const alt = `${site.name}: CS × Business`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Render a penguin component to a data-URI so Satori can draw it as an <img>. */
async function penguinSrc(el: React.ReactElement) {
  const { renderToStaticMarkup } = await import("react-dom/server");
  const svg = renderToStaticMarkup(el).replace("<svg", '<svg width="250" height="300"');
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export default async function OgImage() {
  const [cs, biz] = await Promise.all([
    penguinSrc(<LaptopPenguin animated={false} title="" />),
    penguinSrc(<SuitPenguin animated={false} title="" />),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 70px",
          background: "#F5F0FF",
          border: "14px solid #2A1B4D",
          color: "#2A1B4D",
          fontFamily: "sans-serif",
        }}
      >
        <img src={cs} width={250} height={300} alt="" />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <div style={{ fontSize: 26, letterSpacing: 8, textTransform: "uppercase", color: "#5B4A80" }}>Hi, I&apos;m</div>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 10, fontWeight: 600 }}>
            CS <span style={{ color: "#6B4EE6", margin: "0 16px" }}>×</span> Business
          </div>
          <div style={{ fontSize: 26, marginTop: 18, color: "#5B4A80" }}>{site.subtagline}</div>
        </div>
        <img src={biz} width={250} height={300} alt="" />
      </div>
    ),
    size,
  );
}
