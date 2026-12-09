import { Progress } from "@/registry/ds/progress";
import { define, jsx } from "./types";

export default define({
  controls: {
    value: { type: "select", options: ["0", "25", "50", "75", "100"], default: "50", label: "Valor" },
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    color: { type: "select", options: ["primary", "success", "warning", "danger"], default: "primary" },
    label: { type: "text", default: "Subiendo certificado.pdf" },
    showValue: { type: "boolean", default: true, label: "Porcentaje" },
  },
  render: (v) => (
    <div className="w-72">
      <Progress value={Number(v.value)} size={v.size as never} color={v.color as never} label={v.label || undefined} showValue={v.showValue} />
    </div>
  ),
  snippet: (v) => jsx("Progress", { value: `{${v.value}}`, size: v.size, color: v.color, label: v.label, showValue: v.showValue }, { size: "md", color: "primary" }),
});
