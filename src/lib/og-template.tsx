import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png" as const;

type RenderOgOpts = {
  eyebrow: string;
  title: string;
  footerLeft?: string;
  footerRight?: string;
};

export function renderOgImage({
  eyebrow,
  title,
  footerLeft,
  footerRight,
}: RenderOgOpts): ImageResponse {
  const leftText = footerLeft ?? siteConfig.contact.serviceAreaLabel;
  const rightText = footerRight ?? "liam-closing.fr";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #04050c 0%, #0a0c18 55%, #14182e 100%)",
          padding: 72,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#f6f8ff",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -240,
            right: -160,
            width: 720,
            height: 720,
            background: "radial-gradient(circle, rgba(99, 102, 241, 0.5), transparent 62%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            left: -180,
            width: 640,
            height: 640,
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.4), transparent 62%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(99, 102, 241, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.07) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* En-tête : monogramme + nom */}
        <div style={{ display: "flex", alignItems: "center", gap: 22, position: "relative" }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 38,
              background: "linear-gradient(135deg, #3b82f6, #6366f1 55%, #8b5cf6)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            L
          </div>
          <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: 0.5 }}>
            {siteConfig.name}
          </div>
        </div>

        {/* Titre */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, position: "relative" }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 5,
              color: "#a5b4fc",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: 70,
              lineHeight: 1.07,
              letterSpacing: -1.5,
              maxWidth: 1000,
              fontWeight: 600,
            }}
          >
            {title}
          </div>
        </div>

        {/* Pied */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 24,
            color: "#b3bce4",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: "#6366f1" }} />
            {leftText}
          </div>
          <div>{rightText}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
