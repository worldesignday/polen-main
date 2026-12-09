import { Avatar, AvatarGroup } from "@/registry/ds/avatar";
import { Badge, Chip } from "@/registry/ds/badge";
import { Card, CardBody, CardDescription, CardFooter, CardMedia, CardTitle } from "@/registry/ds/card";

export default function CardRecipes() {
  return (
    <div className="grid w-full max-w-2xl gap-5 sm:grid-cols-2">
      {/* Receta "Media": toda la card es un link */}
      <Card href="#" variant="elevated">
        <CardMedia>
          <div className="bg-linear-to-br from-primary-subtle to-info-subtle" />
        </CardMedia>
        <CardBody>
          <div className="flex gap-2">
            <Badge size="sm">Nuevo</Badge>
            <Badge size="sm" variant="stroke">Posgrado</Badge>
          </div>
          <CardTitle>Maestría en Ciencia de Datos</CardTitle>
          <CardDescription>Dos años, modalidad híbrida. Inscripciones hasta el 30 de marzo.</CardDescription>
        </CardBody>
      </Card>

      {/* Receta "Pago": footer con estado */}
      <Card padding="sm">
        <CardBody>
          <CardTitle as="h4">Matrícula 2026-1</CardTitle>
          <CardDescription>Vence el 10 de abril.</CardDescription>
          <p className="mt-2 text-heading-xs font-medium text-fg">$99.00</p>
        </CardBody>
        <CardFooter>
          <AvatarGroup size="xs" label="Responsables de pago">
            <Avatar size="xs" name="Julia Arce" />
            <Avatar size="xs" name="Martín Ferro" />
          </AvatarGroup>
          <Chip status="warning">Pendiente</Chip>
        </CardFooter>
      </Card>
    </div>
  );
}
