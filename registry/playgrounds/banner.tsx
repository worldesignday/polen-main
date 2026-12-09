import { Banner } from "@/registry/ds/alert";
import { Button } from "@/registry/ds/button";
import { define, jsx } from "./types";

export default define({
  controls: {
    color: { type: "select", options: ["neutral", "info", "success", "warning", "danger"], default: "info" },
    variant: { type: "select", options: ["subtle", "solid"], default: "subtle" },
    title: { type: "text", default: "Mantenimiento programado" },
    description: { type: "text", default: "El campus no estará disponible el sábado de 2:00 a 4:00.", label: "Descripción" },
    action: { type: "boolean", default: true, label: "Acción" },
    icon: { type: "boolean", default: true },
    dismissible: { type: "boolean", default: true, label: "Cerrable" },
  },
  render: (v) => (
    <div className="w-full">
      <Banner
        color={v.color as never}
        variant={v.variant as never}
        title={v.title || undefined}
        icon={v.icon}
        action={
          v.action ? (
            <Button size="sm" variant={v.variant === "solid" ? "stroke" : "text"}>
              Ver detalles
            </Button>
          ) : undefined
        }
        onDismiss={v.dismissible ? () => {} : undefined}
      >
        {v.description || undefined}
      </Banner>
    </div>
  ),
  snippet: (v) =>
    jsx(
      "Banner",
      {
        color: v.color,
        variant: v.variant,
        title: v.title,
        icon: v.icon ? undefined : "{false}",
        action: v.action ? `{<Button size="sm" variant="${v.variant === "solid" ? "stroke" : "text"}">Ver detalles</Button>}` : undefined,
        onDismiss: v.dismissible ? "{close}" : undefined,
      },
      { color: "neutral", variant: "subtle" },
      v.description || undefined,
    ),
});
