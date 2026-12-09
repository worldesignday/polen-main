import { Button } from "@/registry/ds/button";
import { Card, CardBody, CardDescription, CardFooter, CardIcon, CardMedia, CardTitle } from "@/registry/ds/card";
import { BookOpen } from "@/registry/ds/icons";
import { block, define, jsx } from "./types";

export default define({
  controls: {
    variant: { type: "select", options: ["outline", "elevated"], default: "outline" },
    padding: { type: "select", options: ["sm", "md"], default: "md" },
    title: { type: "text", default: "Ingeniería en Sistemas" },
    description: { type: "text", default: "5 años · Campus Centro · Modalidad presencial y virtual.", label: "Descripción" },
    media: { type: "boolean", default: false, label: "Imagen" },
    icon: { type: "boolean", default: true, label: "Icono" },
    footer: { type: "boolean", default: false },
    link: { type: "boolean", default: false, label: "Toda la card es link" },
  },
  render: (v) => (
    <div className="w-80">
      <Card variant={v.variant as never} padding={v.padding as never} href={v.link ? "#" : undefined}>
        {v.media && (
          <CardMedia>
            <div className="bg-[linear-gradient(135deg,var(--primary-subtle),var(--primary-faint))]" />
          </CardMedia>
        )}
        <CardBody>
          {v.icon && (
            <CardIcon>
              <BookOpen />
            </CardIcon>
          )}
          <CardTitle>{v.title}</CardTitle>
          {v.description && <CardDescription>{v.description}</CardDescription>}
        </CardBody>
        {v.footer && (
          <CardFooter>
            <span className="text-xs text-fg-muted">Inscripciones abiertas</span>
            {!v.link && (
              <Button variant="tonal" size="sm">
                Ver plan
              </Button>
            )}
          </CardFooter>
        )}
      </Card>
    </div>
  ),
  snippet: (v) =>
    block("Card", { variant: v.variant, padding: v.padding, href: v.link ? "#" : undefined }, { variant: "outline", padding: "md" }, [
      ...(v.media ? ['<CardMedia>\n  <img src="/carrera.jpg" alt="" />\n</CardMedia>'] : []),
      block("CardBody", {}, {}, [
        ...(v.icon ? ["<CardIcon>\n  <BookOpen />\n</CardIcon>"] : []),
        jsx("CardTitle", {}, {}, v.title),
        ...(v.description ? [jsx("CardDescription", {}, {}, v.description)] : []),
      ]),
      ...(v.footer
        ? [
            block("CardFooter", {}, {}, [
              '<span className="text-xs text-fg-muted">Inscripciones abiertas</span>',
              ...(v.link ? [] : ['<Button variant="tonal" size="sm">Ver plan</Button>']),
            ]),
          ]
        : []),
    ]),
});
