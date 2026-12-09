import { Button } from "@/registry/ds/button";
import { Card, CardBody, CardDescription, CardIcon, CardTitle } from "@/registry/ds/card";
import { CheckCircle } from "@/registry/ds/icons";

export default function CardBasic() {
  return (
    <div className="w-80">
      <Card>
        <CardBody>
          <CardIcon>
            <CheckCircle />
          </CardIcon>
          <CardTitle>Equipo académico</CardTitle>
          <CardDescription>Coordinadores y docentes responsables del programa y su acompañamiento.</CardDescription>
          <div className="mt-3">
            <Button variant="tonal" size="sm">Conocer al equipo</Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
