import { Button } from "@/registry/ds/button";
import { Tooltip, TooltipProvider } from "@/registry/ds/tooltip";
import { define, jsx } from "./types";

export default define({
  controls: {
    side: { type: "select", options: ["top", "right", "bottom", "left"], default: "top", label: "Lado" },
    align: { type: "select", options: ["start", "center", "end"], default: "center", label: "Alineación" },
    delay: { type: "select", options: ["0", "400", "800"], default: "400", label: "Retraso (ms)" },
    content: { type: "text", default: "Cupos limitados", label: "Contenido" },
    description: { type: "text", default: "", label: "Descripción" },
    arrow: { type: "boolean", default: true, label: "Flecha" },
  },
  render: (v) => (
    <TooltipProvider>
      <Tooltip content={v.content} description={v.description || undefined} side={v.side as never} align={v.align as never} arrow={v.arrow} delay={Number(v.delay)}>
        <Button variant="stroke">Pasá el mouse o enfocá</Button>
      </Tooltip>
    </TooltipProvider>
  ),
  snippet: (v) =>
    jsx(
      "Tooltip",
      { content: v.content, description: v.description, side: v.side, align: v.align, arrow: v.arrow ? undefined : "{false}", delay: v.delay === "400" ? undefined : `{${v.delay}}` },
      { side: "top", align: "center" },
      '\n  <Button variant="stroke">Inscribirme</Button>\n',
    ),
});
