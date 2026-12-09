import { ImageResponse } from "next/og";

const MARK_PATH =
  "M6.82218 33.5198C4.37677 35.8946 3.73535 40.1853 4.24982 43.4383C6.10726 55.2327 25.2964 53.0375 27.3008 67.7256C29.7128 85.3607 2.45919 89.6846 0.621792 70.2268C-0.467285 58.785 -0.407152 31.1715 3.12066 20.7009C10.2765 -0.533035 37.5635 -8.03011 51.9554 10.6494C68.0844 31.5773 46.0623 59.9757 21.0336 51.2413C13.7041 48.6869 6.22753 41.8351 6.82218 33.5264V33.5198Z";

export const ogSize = { width: 1200, height: 630 };

/** OG de marca: fondo claro, marca P, título y kicker. Fuente default (Inter). */
export function renderOg({ title, subtitle }: { title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#fbfdfc",
          backgroundImage: "radial-gradient(circle at 85% 20%, #e6f8e7 0%, #fbfdfc 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="84" height="107" viewBox="0 0 60 83" fill="none">
          <path d={MARK_PATH} fill="#00922e" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 24, fontWeight: 500, color: "#018228", letterSpacing: 2, textTransform: "uppercase" }}>
            Polen — Design System
          </div>
          <div style={{ fontSize: 76, fontWeight: 600, color: "#1a211e", lineHeight: 1.05, letterSpacing: -2 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 30, color: "#5f6563", lineHeight: 1.35, maxWidth: 900 }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
    ),
    ogSize,
  );
}
