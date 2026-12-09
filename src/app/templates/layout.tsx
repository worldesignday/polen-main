import type { Metadata } from "next";

export const metadata: Metadata = {
  // Son previews a pantalla completa de la doc, no páginas para indexar
  robots: { index: false, follow: false },
};

/** Los templates se ven solos: sin header ni sidebar de Polen, como quedarían en una app real. */
export default function TemplatesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div id="main-content" className="flex flex-1 flex-col">
      {children}
    </div>
  );
}
