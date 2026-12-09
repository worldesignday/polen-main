import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";

/** Bloque de código con Shiki dual-theme (server-side, cero JS de highlight). */
export async function CodeBlock({
  code,
  lang = "tsx",
}: {
  code: string;
  lang?: string;
}) {
  const html = await codeToHtml(code.trimEnd(), {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });

  return (
    <div className="group relative">
      <div
        className="overflow-x-auto rounded-lg border border-border bg-bg-subtle text-sm [&_pre]:m-0 [&_pre]:bg-transparent [&_pre]:p-4"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <CopyButton text={code.trimEnd()} />
    </div>
  );
}
