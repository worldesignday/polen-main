import { siteUrl } from "@/lib/site-url";
import { CopyButton } from "./copy-button";

/** Comando de instalación de un item del registry (`init` usa `shadcn init`). La URL sale de `siteUrl` (ver src/lib/site-url.ts). */
export function Install({ name }: { name: string }) {
  const cmd = `npx shadcn@latest ${name === "init" ? "init" : "add"} ${siteUrl}/r/${name}.json`;
  return (
    <div className="group relative mt-4">
      <pre className="overflow-x-auto rounded-lg border border-border bg-bg-subtle p-4 font-mono text-sm text-fg">
        <code>{cmd}</code>
      </pre>
      <CopyButton text={cmd} />
    </div>
  );
}
