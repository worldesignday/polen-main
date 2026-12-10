// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1461-14635
// source=registry/ds/card.tsx
// component=Card
import figma from "figma";

const instance = figma.selectedInstance;

// Los 19 tipos son recetas sobre una sola superficie: Card + CardMedia / CardBody / CardIcon / CardTitle / CardDescription / CardFooter
const type = instance.getEnum("Type", { Feature: "Feature", Tarea: "Tarea", Destino: "Destino", Credencial: "Credencial", Equipo: "Equipo", Sesión: "Sesión", Reporte: "Reporte", Horario: "Horario", Niveles: "Niveles", Pago: "Pago", Marca: "Marca", Ticket: "Ticket", Membresía: "Membresía", Media: "Media", Descarga: "Descarga", Carrusel: "Carrusel", Convocatoria: "Convocatoria", Destacado: "Destacado", Portada: "Portada" });
const showList = instance.getBoolean("Show list");
const showMedia = instance.getBoolean("Show media");
const showFav = instance.getBoolean("Show fav");
const showLikes = instance.getBoolean("Show likes");
const showTag = instance.getBoolean("Show tag");

const swap = instance.getInstanceSwap("Icon swap");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;
const titleText = instance.findText("Title");
const title = titleText && titleText.type === "TEXT" ? titleText.textContent : "…";
const descriptionText = instance.findText("Description");
const description = descriptionText && descriptionText.type === "TEXT" ? descriptionText.textContent : "…";

const extras = [showList ? "lista de ítems" : "", showTag ? "tag" : "", showFav ? "favorito" : "", showLikes ? "likes" : ""].filter(Boolean);

export default {
  example: figma.code`<Card>${showMedia ? `
  <CardMedia>
    <img src="…" alt="" />
  </CardMedia>` : ""}
  <CardBody>${icon ? figma.code`
    <CardIcon>${icon}</CardIcon>` : ""}
    <CardTitle>${title}</CardTitle>
    <CardDescription>${description}</CardDescription>
  </CardBody>
</Card>
// Receta "${type}": ver /especialidades/digital/componentes/card${extras.length ? ` (${extras.join(", ")} se arman dentro del cuerpo)` : ""}`,
  imports: ['import { Card, CardBody, CardDescription, CardIcon, CardMedia, CardTitle } from "@/components/ds/card"'],
  id: "card",
  metadata: { nestable: false },
};
