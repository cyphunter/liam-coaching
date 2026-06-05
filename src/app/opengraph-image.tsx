import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-template";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Liam — Coach en closing & setting pour indépendants";

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Closing & setting · Indépendants",
    title: "Je t'installe mes process pour closer sans objections.",
  });
}
