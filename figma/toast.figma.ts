// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1274-1988
// source=registry/ds/toast.tsx
// component=useToast
// figma-ignore: Show icon (el ícono sale del color), Dismissible (en código siempre se puede cerrar)
import figma from "figma";

const instance = figma.selectedInstance;

// Un toast no se escribe como JSX: se dispara con el hook useToast()
const title = instance.getString("Title");
const description = instance.getString("Description");
const actionLabel = instance.getString("Action label");
const showDescription = instance.getBoolean("Show description");
const showAction = instance.getBoolean("Show action");
const color = instance.getEnum("Color", { Neutral: "neutral", Info: "info", Success: "success", Warning: "warning", Error: "danger" });

export default {
  example: figma.code`toast({
  title: "${title}",${showDescription ? `
  description: "${description}",` : ""}${color !== "neutral" ? `
  color: "${color}",` : ""}${showAction ? `
  action: { label: "${actionLabel}", onClick: () => {} },` : ""}
})`,
  imports: ['import { useToast } from "@/components/ds/toast"', "// const toast = useToast()"],
  id: "toast",
  metadata: { nestable: false },
};
