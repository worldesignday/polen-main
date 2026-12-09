import { renderOg, ogSize } from "@/lib/og";

export const alt = "Polen — Design System";
export const size = ogSize;
export const contentType = "image/png";

export default function OgImage() {
  return renderOg({
    title: "Un sistema, una voz visual.",
    subtitle:
      "Tokens, componentes y motion documentados con previews en vivo y código real.",
  });
}
