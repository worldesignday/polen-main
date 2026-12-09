import { Button } from "@/registry/ds/button";
import { ArrowUpRight } from "@/registry/ds/icons";
import { define, jsx } from "./types";

export default define({
  controls: {
    variant: { type: "select", options: ["fill", "stroke", "tonal", "text"], default: "fill" },
    size: { type: "select", options: ["sm", "md", "lg", "xl"], default: "md" },
    radius: { type: "select", options: ["full", "semi"], default: "full" },
    icon: { type: "select", options: ["none", "left", "right", "both", "only"], default: "none", label: "Icono" },
    iconMode: { type: "select", options: ["inside", "pill", "outside"], default: "inside", label: "Modo" },
    label: { type: "text", default: "Inscribirme" },
    loading: { type: "boolean", default: false },
    fullWidth: { type: "boolean", default: false },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <Button
      variant={v.variant as never}
      size={v.size as never}
      radius={v.radius as never}
      iconMode={v.iconMode as never}
      iconLeft={v.icon === "left" || v.icon === "both" ? <ArrowUpRight /> : undefined}
      iconRight={v.icon === "right" || v.icon === "both" ? <ArrowUpRight /> : undefined}
      iconOnly={v.icon === "only" ? <ArrowUpRight /> : undefined}
      aria-label={v.icon === "only" ? v.label : undefined}
      loading={v.loading}
      fullWidth={v.fullWidth}
      disabled={v.disabled}
    >
      {v.label}
    </Button>
  ),
  snippet: (v) => {
    const side = v.icon === "left" || v.icon === "right" || v.icon === "both";
    return jsx(
      "Button",
      {
        variant: v.variant,
        size: v.size,
        radius: v.radius,
        iconMode: side ? v.iconMode : undefined,
        iconLeft: v.icon === "left" || v.icon === "both" ? "{<ArrowUpRight />}" : undefined,
        iconRight: v.icon === "right" || v.icon === "both" ? "{<ArrowUpRight />}" : undefined,
        iconOnly: v.icon === "only" ? "{<ArrowUpRight />}" : undefined,
        "aria-label": v.icon === "only" ? v.label : undefined,
        loading: v.loading,
        fullWidth: v.fullWidth,
        disabled: v.disabled,
      },
      { variant: "fill", size: "md", radius: "full", iconMode: "inside" },
      v.icon === "only" ? undefined : v.label,
    );
  },
});
