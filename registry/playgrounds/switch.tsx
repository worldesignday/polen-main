import { Switch } from "@/registry/ds/switch";
import { define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Notificaciones por correo" },
    supporting: { type: "text", default: "", label: "Apoyo" },
    checked: { type: "boolean", default: true, label: "Prendido" },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => <Switch key={String(v.checked)} size={v.size as never} label={v.label} supporting={v.supporting || undefined} defaultChecked={v.checked} disabled={v.disabled} />,
  snippet: (v) => jsx("Switch", { size: v.size, label: v.label, supporting: v.supporting, defaultChecked: v.checked, disabled: v.disabled }, { size: "md" }),
});
