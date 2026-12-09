import { Banner } from "@/registry/ds/alert";
import { Button } from "@/registry/ds/button";

export default function BannerBasic() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Banner color="info" title="Inscripciones abiertas" action={<Button variant="text" size="sm">Inscribirme</Button>}>
        Hasta el 30 de marzo para el primer semestre.
      </Banner>
      <Banner color="warning" variant="solid" title="Mantenimiento programado">
        El domingo de 2:00 a 4:00 el campus virtual no va a estar disponible.
      </Banner>
    </div>
  );
}
