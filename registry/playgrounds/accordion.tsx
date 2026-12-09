import { Accordion, AccordionItem } from "@/registry/ds/accordion";
import { Button } from "@/registry/ds/button";
import { BookOpen } from "@/registry/ds/icons";
import { block, define, jsx } from "./types";

const faqs = [
  { title: "¿Cuándo abren las inscripciones?", body: "El primer lunes de febrero y de julio. Te avisamos por correo una semana antes." },
  { title: "¿Puedo cambiar de carrera?", body: "Sí, una vez por año, con las materias aprobadas que sean equivalentes." },
  { title: "¿Hay becas para segundo año?", body: "Sí: por promedio y por situación económica. Se piden en marzo." },
];

export default define({
  controls: {
    variant: { type: "select", options: ["divider", "cards"], default: "divider" },
    toggle: { type: "select", options: ["chevron", "plus", "capsule"], default: "chevron" },
    size: { type: "select", options: ["sm", "md"], default: "md" },
    leading: { type: "select", options: ["none", "icon", "number"], default: "none", label: "Antes del título" },
    accent: { type: "boolean", default: true, label: "Acento" },
    action: { type: "boolean", default: false, label: "Acción" },
  },
  render: (v) => (
    <div className="w-full max-w-xl">
      <Accordion variant={v.variant as never} toggle={v.toggle as never} size={v.size as never} accent={v.accent} defaultValue={["0"]}>
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={String(i)}
            title={f.title}
            icon={v.leading === "icon" ? <BookOpen /> : undefined}
            number={v.leading === "number" ? `0${i + 1}` : undefined}
            action={v.action ? <Button variant="text" size="sm">Ver más</Button> : undefined}
          >
            {f.body}
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  ),
  snippet: (v) =>
    block(
      "Accordion",
      { variant: v.variant, toggle: v.toggle, size: v.size, accent: v.accent ? undefined : "{false}", defaultValue: '{["0"]}' },
      { variant: "divider", toggle: "chevron", size: "md" },
      faqs.map((f, i) =>
        jsx(
          "AccordionItem",
          {
            value: String(i),
            title: f.title,
            icon: v.leading === "icon" ? "{<BookOpen />}" : undefined,
            number: v.leading === "number" ? `0${i + 1}` : undefined,
            action: v.action ? '{<Button variant="text" size="sm">Ver más</Button>}' : undefined,
          },
          {},
          f.body,
        ),
      ),
    ),
});
