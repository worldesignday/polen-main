import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem } from "@/registry/ds/breadcrumb";
import { Home } from "@/registry/ds/icons";
import { block, define, jsx } from "./types";

const path = ["Carreras", "Ingeniería", "Plan de estudios", "Correlativas"];

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md"], default: "md" },
    depth: { type: "select", options: ["2", "3", "4"], default: "3", label: "Niveles" },
    homeIcon: { type: "boolean", default: false, label: "Icono en Inicio" },
    ellipsis: { type: "boolean", default: false, label: "Colapsar el medio" },
  },
  render: (v) => {
    const levels = path.slice(0, Number(v.depth));
    const collapse = v.ellipsis && levels.length >= 3;
    const shown = collapse ? levels.slice(-2) : levels;
    return (
      <Breadcrumb size={v.size as never}>
        <BreadcrumbItem href="#" separator={false} icon={v.homeIcon ? <Home /> : undefined}>
          Inicio
        </BreadcrumbItem>
        {collapse && <BreadcrumbEllipsis />}
        {shown.map((p, i) => (
          <BreadcrumbItem key={p} href={i === shown.length - 1 ? undefined : "#"} current={i === shown.length - 1}>
            {p}
          </BreadcrumbItem>
        ))}
      </Breadcrumb>
    );
  },
  snippet: (v) => {
    const levels = path.slice(0, Number(v.depth));
    const collapse = v.ellipsis && levels.length >= 3;
    const shown = collapse ? levels.slice(-2) : levels;
    return block("Breadcrumb", { size: v.size }, { size: "md" }, [
      jsx("BreadcrumbItem", { href: "#", separator: "{false}", icon: v.homeIcon ? "{<Home />}" : undefined }, {}, "Inicio"),
      ...(collapse ? ["<BreadcrumbEllipsis />"] : []),
      ...shown.map((p, i) => (i === shown.length - 1 ? jsx("BreadcrumbItem", { current: true }, {}, p) : jsx("BreadcrumbItem", { href: "#" }, {}, p))),
    ]);
  },
});
