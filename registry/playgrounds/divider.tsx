import { Divider } from "@/registry/ds/divider";
import { define, jsx } from "./types";

export default define({
  controls: {
    orientation: { type: "select", options: ["horizontal", "vertical"], default: "horizontal", label: "Orientación" },
    variant: { type: "select", options: ["default", "subtle"], default: "default" },
    label: { type: "text", default: "", label: "Texto (solo horizontal)" },
  },
  render: (v) =>
    v.orientation === "vertical" ? (
      <div className="flex h-10 items-center gap-4 text-sm text-fg-muted">
        Lista
        <Divider orientation="vertical" variant={v.variant as never} />
        Grilla
        <Divider orientation="vertical" variant={v.variant as never} />
        Mapa
      </div>
    ) : (
      <div className="w-72">
        <Divider variant={v.variant as never}>{v.label || undefined}</Divider>
      </div>
    ),
  snippet: (v) =>
    jsx(
      "Divider",
      { orientation: v.orientation, variant: v.variant },
      { orientation: "horizontal", variant: "default" },
      v.orientation === "horizontal" && v.label ? v.label : undefined,
    ),
});
