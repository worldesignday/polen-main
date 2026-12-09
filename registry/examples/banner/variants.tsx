"use client";

import { Banner } from "@/registry/ds/alert";
import { Button } from "@/registry/ds/button";

/** Solid para lo que no puede pasar desapercibido (una caída); subtle para avisos normales. Sin ✕ cuando el aviso tiene que quedarse */
export default function BannerVariants() {
  return (
    <div className="flex w-full flex-col gap-3">
      <Banner
        color="danger"
        variant="solid"
        title="El campus está en mantenimiento"
        action={
          // Sobre solid, la acción hereda el color on-solid: un link, no un Button
          <a href="#" className="font-medium underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_var(--focus-ring)]">
            Estado del sistema
          </a>
        }
      >
        Volvemos a las 6:00. Las inscripciones de hoy se extienden un día.
      </Banner>
      <Banner color="success" title="Inscripción confirmada" action={<Button size="sm" variant="text">Ver comprobante</Button>} onDismiss={() => {}}>
        Te enviamos el detalle por correo.
      </Banner>
      <Banner color="warning" title="Te falta la foto del carnet" action={<Button size="sm" variant="text">Subirla</Button>}>
        Sin la foto no podés rendir finales.
      </Banner>
    </div>
  );
}
