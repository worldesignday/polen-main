import { Alert } from "@/registry/ds/alert";
import { define, jsx } from "./types";

export default define({
  controls: {
    color: { type: "select", options: ["neutral", "info", "success", "warning", "danger"], default: "neutral" },
    variant: { type: "select", options: ["subtle", "outline", "solid"], default: "subtle" },
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    title: { type: "text", default: "Tu inscripción vence en 3 días" },
    description: { type: "text", default: "Completá el pago para conservar el cupo.", label: "Descripción" },
    icon: { type: "boolean", default: true },
    dismissible: { type: "boolean", default: false, label: "Cerrable" },
  },
  render: (v) => (
    <div className="w-full max-w-md">
      <Alert color={v.color as never} variant={v.variant as never} size={v.size as never} title={v.title} icon={v.icon} onDismiss={v.dismissible ? () => {} : undefined}>
        {v.description || undefined}
      </Alert>
    </div>
  ),
  snippet: (v) =>
    jsx(
      "Alert",
      { color: v.color, variant: v.variant, size: v.size, title: v.title, icon: v.icon ? undefined : "{false}", onDismiss: v.dismissible ? "{close}" : undefined },
      { color: "neutral", variant: "subtle", size: "md" },
      v.description || undefined,
    ),
});
