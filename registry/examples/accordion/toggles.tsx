import { Accordion, AccordionItem } from "@/registry/ds/accordion";

export default function AccordionToggles() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-3">
      {(["chevron", "plus", "capsule"] as const).map((toggle) => (
        <Accordion key={toggle} toggle={toggle} size="sm" accent={false}>
          <AccordionItem value="a" title={toggle}>
            El indicador cambia al abrir; nunca es una ✕.
          </AccordionItem>
        </Accordion>
      ))}
    </div>
  );
}
