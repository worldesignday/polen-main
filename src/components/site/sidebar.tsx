import { source } from "@/lib/source";
import { SidebarLink } from "./sidebar-link";

type TreeNode = (typeof source.pageTree)["children"][number];

function SidebarNode({ node, depth }: { node: TreeNode; depth: number }) {
  if (node.type === "separator") {
    return (
      <li className="mt-6 mb-2 px-2 text-xs font-medium uppercase tracking-wide text-fg-subtle">
        {node.name}
      </li>
    );
  }

  if (node.type === "folder") {
    return (
      <li className="mt-6 first:mt-0">
        <span className="mb-1 block px-2 text-xs font-medium uppercase tracking-wide text-fg-subtle">
          {node.name}
        </span>
        <ul>
          {node.index && <SidebarNode node={node.index} depth={depth + 1} />}
          {node.children.map((child, i) => (
            <SidebarNode key={i} node={child} depth={depth + 1} />
          ))}
        </ul>
      </li>
    );
  }

  return (
    <li>
      <SidebarLink href={node.url}>{node.name}</SidebarLink>
    </li>
  );
}

/** ¿La carpeta contiene páginas bajo /<layer>? */
function belongsTo(node: TreeNode, layer: string): boolean {
  const prefix = `/${layer}`;
  const matches = (url: string) => url === prefix || url.startsWith(`${prefix}/`);
  if (node.type === "page") return matches(node.url);
  if (node.type === "folder") {
    return (node.index ? matches(node.index.url) : false) || node.children.some((c) => belongsTo(c, layer));
  }
  return false;
}

/** Barra lateral contextual: muestra solo la rama (capa) en la que está el usuario. */
export function Sidebar({ layer }: { layer?: string }) {
  const nodes = layer
    ? source.pageTree.children.filter((node) => belongsTo(node, layer))
    : source.pageTree.children;

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-border py-6 pr-4 md:block">
      <nav aria-label="Navegación de la sección">
        <ul>
          {nodes.map((node, i) => (
            <SidebarNode key={i} node={node} depth={0} />
          ))}
        </ul>
      </nav>
    </aside>
  );
}
