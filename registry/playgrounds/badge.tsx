import { Badge } from "@/registry/ds/badge";
import { ArrowUpRight } from "@/registry/ds/icons";
import { define, jsx } from "./types";

export default define({
  controls: {
    variant: { type: "select", options: ["fill", "tonal", "stroke"], default: "tonal" },
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    radius: { type: "select", options: ["full", "semi"], default: "full" },
    label: { type: "text", default: "Beca 50%" },
    iconRight: { type: "boolean", default: false, label: "Icono derecho" },
  },
  render: (v) => (
    <Badge variant={v.variant as never} size={v.size as never} radius={v.radius as never} iconRight={v.iconRight ? <ArrowUpRight /> : undefined}>
      {v.label}
    </Badge>
  ),
  snippet: (v) =>
    jsx("Badge", { variant: v.variant, size: v.size, radius: v.radius, iconRight: v.iconRight ? "{<ArrowUpRight />}" : undefined }, { variant: "tonal", size: "md", radius: "full" }, v.label),
});
