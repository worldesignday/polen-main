import { notFound } from "next/navigation";
import { findNeighbour } from "fumadocs-core/page-tree";
import { source } from "@/lib/source";
import { mdxComponents } from "@/components/docs/mdx-components";
import { Toc } from "@/components/docs/toc";
import { layerOf, flexibilityLabel, flexibilityClass, accessLabel, type AccessLevel } from "@/lib/layers";

const statusLabel: Record<string, { text: string; className: string }> = {
  draft: { text: "Draft", className: "bg-surface text-fg-muted" },
  beta: { text: "Beta", className: "bg-primary-subtle text-primary-active" },
  stable: { text: "Estable", className: "bg-primary text-primary-fg" },
};

function PrevNext({ url }: { url: string }) {
  const { previous, next } = findNeighbour(source.pageTree, url);
  if (!previous && !next) return null;
  const link = "flex flex-col gap-1 rounded-lg border border-border p-4 text-sm transition-colors hover:border-border-hover hover:bg-bg-subtle";
  return (
    <nav aria-label="Páginas anterior y siguiente" className="mt-16 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
      {previous ? (
        <a href={previous.url} className={link}>
          <span className="text-xs text-fg-subtle">← Anterior</span>
          <span className="font-medium text-fg">{previous.name}</span>
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a href={next.url} className={`${link} text-right`}>
          <span className="text-xs text-fg-subtle">Siguiente →</span>
          <span className="font-medium text-fg">{next.name}</span>
        </a>
      )}
    </nav>
  );
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const status = statusLabel[page.data.status];
  const layer = layerOf(page.slugs);
  const access = page.data.access as AccessLevel;

  return (
    <>
      <article className="min-w-0 flex-1 py-10 md:px-10">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3">
            <h1 className="text-heading-xs font-medium tracking-tight text-fg">
              {page.data.title}
            </h1>
            {status && (
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-medium ${status.className}`}
              >
                {status.text}
              </span>
            )}
          </div>
          {layer && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className={`rounded-md px-2 py-0.5 ${flexibilityClass[layer.flexibility]}`}>
                {layer.level > 0 ? `Capa ${layer.level} · ` : ""}
                {flexibilityLabel[layer.flexibility]}
              </span>
              <span
                className="rounded-md border border-border px-2 py-0.5 text-fg-muted"
                title="Nivel de acceso previsto. En esta versión todo el contenido es público."
              >
                {accessLabel[access]}
              </span>
            </div>
          )}
          {page.data.description && (
            <p className="mt-3 text-lg leading-8 text-fg-muted">
              {page.data.description}
            </p>
          )}
          {(page.data.figma || page.data.source) && (
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              {page.data.figma && (
                <a
                  href={page.data.figma}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 font-medium text-fg-muted transition-colors hover:border-border-hover hover:text-fg"
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M6.5 3.5h-3v9h9v-3M9.500 2.500h4v4M13 3 7.500 8.500" />
                  </svg>
                  Abrir en Figma
                </a>
              )}
              {page.data.source && (
                <code className="rounded-md border border-border bg-bg-subtle px-2.5 py-1 font-mono text-[12.5px] text-fg-muted">
                  {page.data.source}
                </code>
              )}
            </div>
          )}
          <div className="mt-8">
            <MDX components={mdxComponents} />
          </div>
          <PrevNext url={page.url} />
        </div>
      </article>
      <Toc items={page.data.toc} />
    </>
  );
}

export function generateStaticParams() {
  // Estas capas tienen su propia landing en src/app/(site)/<capa>
  const landings = ["identidad", "especialidades", "criterios", "recursos"];
  return source.generateParams().filter((p) => !landings.includes(p.slug.join("/")));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const ogUrl = `/og/docs/${slug.join("/")}`;
  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
  };
}
