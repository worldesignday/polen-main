import { Chip } from "@/registry/ds/badge";
import { ArrowUpRight } from "@/registry/ds/icons";
import { define, jsx } from "./types";

export default define({
  controls: {
    kind: { type: "select", options: ["status", "link", "button"], default: "status", label: "Tipo" },
    status: { type: "select", options: ["success", "warning", "danger"], default: "success", label: "Estado (solo status)" },
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    radius: { type: "select", options: ["full", "semi"], default: "full" },
    label: { type: "text", default: "Con cupo" },
    iconRight: { type: "boolean", default: false, label: "Icono derecho" },
  },
  render: (v) => {
    const common = { size: v.size as never, radius: v.radius as never, iconRight: v.iconRight ? <ArrowUpRight /> : undefined };
    if (v.kind === "status")
      return (
        <Chip {...common} status={v.status as never}>
          {v.label}
        </Chip>
      );
    if (v.kind === "link")
      return (
        <Chip {...common} href="#">
          {v.label}
        </Chip>
      );
    return (
      <Chip {...common} onClick={() => {}}>
        {v.label}
      </Chip>
    );
  },
  snippet: (v) =>
    jsx(
      "Chip",
      {
        status: v.kind === "status" ? v.status : undefined,
        href: v.kind === "link" ? "#" : undefined,
        onClick: v.kind === "button" ? "{toggle}" : undefined,
        size: v.size,
        radius: v.radius,
        iconRight: v.iconRight ? "{<ArrowUpRight />}" : undefined,
      },
      { size: "md", radius: "full" },
      v.label,
    ),
});
