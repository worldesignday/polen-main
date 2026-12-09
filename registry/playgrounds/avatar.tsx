import { Avatar } from "@/registry/ds/avatar";
import { define, jsx } from "./types";

export default define({
  controls: {
    name: { type: "text", default: "Julia Arce", label: "Nombre" },
    size: { type: "select", options: ["xs", "sm", "md", "lg", "xl"], default: "md" },
  },
  render: (v) => <Avatar name={v.name} size={v.size as never} />,
  snippet: (v) => jsx("Avatar", { name: v.name, size: v.size }, { size: "md" }),
});
