import { Spinner } from "@/registry/ds/spinner";
import { define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg", "xl"], default: "md" },
    label: { type: "text", default: "Cargando", label: "Nombre accesible" },
  },
  render: (v) => <Spinner size={v.size as never} label={v.label || "Cargando"} />,
  snippet: (v) => jsx("Spinner", { size: v.size, label: v.label }, { size: "md", label: "Cargando" }),
});
