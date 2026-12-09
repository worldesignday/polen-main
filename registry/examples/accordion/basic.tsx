import { Accordion, AccordionItem } from "@/registry/ds/accordion";

export default function AccordionBasic() {
  return (
    <div className="w-full max-w-xl">
      <Accordion defaultValue={["1"]}>
        <AccordionItem value="1" title="¿Cuándo abren las inscripciones?">
          El primer lunes de febrero y de julio. Te avisamos por correo una semana antes.
        </AccordionItem>
        <AccordionItem value="2" title="¿Puedo cambiar de carrera?">
          Sí, una vez por año, con las materias aprobadas que sean equivalentes.
        </AccordionItem>
        <AccordionItem value="3" title="¿Hay becas para segundo año?" disabled>
          Próximamente.
        </AccordionItem>
      </Accordion>
    </div>
  );
}
