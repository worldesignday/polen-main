import { Button } from "@/registry/ds/button";
import { ToastProvider, useToast } from "@/registry/ds/toast";
import { define } from "./types";

function Demo({ color, title, description, action, persistent }: { color: string; title: string; description: string; action: boolean; persistent: boolean }) {
  const toast = useToast();
  return (
    <Button
      variant="tonal"
      onClick={() =>
        toast({
          color: color as never,
          title: title || "Listo",
          description: description || undefined,
          timeout: persistent ? 0 : undefined,
          action: action ? { label: "Deshacer", onClick: () => {} } : undefined,
        })
      }
    >
      Mostrar toast
    </Button>
  );
}

export default define({
  controls: {
    color: { type: "select", options: ["neutral", "info", "success", "warning", "danger"], default: "success" },
    title: { type: "text", default: "Cambios guardados" },
    description: { type: "text", default: "", label: "Descripción" },
    action: { type: "boolean", default: false, label: "Con acción" },
    persistent: { type: "boolean", default: false, label: "No se cierra solo" },
  },
  render: (v) => (
    <ToastProvider>
      <Demo color={v.color} title={v.title} description={v.description} action={v.action} persistent={v.persistent} />
    </ToastProvider>
  ),
  snippet: (v) => {
    const opts = [
      v.color !== "neutral" ? `color: "${v.color}"` : null,
      `title: "${v.title || "Listo"}"`,
      v.description ? `description: "${v.description}"` : null,
      v.persistent ? "timeout: 0" : null,
      v.action ? 'action: { label: "Deshacer", onClick: undo }' : null,
    ].filter(Boolean);
    return `const toast = useToast();\n\ntoast({\n  ${opts.join(",\n  ")},\n});`;
  },
});
