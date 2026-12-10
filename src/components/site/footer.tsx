import Link from "next/link";
import { layers } from "@/lib/layers";

const columns = [
  {
    title: "Sistema",
    links: layers.filter((l) => l.level > 0).map((l) => ({ label: l.name, href: l.href })),
  },
  {
    title: "Gobernanza",
    links: [
      { label: "Novedades", href: "/gobernanza/novedades" },
      { label: "Estado", href: "/gobernanza/estado" },
      { label: "Contribuir", href: "/gobernanza/contribuir" },
    ],
  },
  {
    title: "Ayuda",
    links: [
      { label: "Criterios y excepciones", href: "/criterios" },
      { label: "Uso de IA", href: "/ia" },
    ],
  },
];

/** Pie de página global: aparece en la home y en todas las páginas del sistema */
export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle">
      <div className="mx-auto grid w-full max-w-screen-2xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-fg">Polen · UEB</span>
          <p className="max-w-xs text-sm text-fg-muted">
            Una sola fuente de marca para la comunidad de la Universidad El Bosque.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2 text-sm">
            <span className="font-semibold text-fg">{col.title}</span>
            {col.links.map((link) => (
              <Link key={link.href} href={link.href} className="text-fg-muted transition-colors hover:text-fg">
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
    </footer>
  );
}
