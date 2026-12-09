// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1609-1777
// source=registry/ds/stepper.tsx
// component=Stepper
// figma-ignore: Number (es la posición en el array), Orientation, Size (los define el Stepper), State (lo decide `current` del Stepper)
import figma from "figma";

const instance = figma.selectedInstance;

// Un paso no es un componente en código: es un objeto del array `steps` del Stepper
const label = instance.getString("Label");
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Show description");

export default {
  example: figma.code`{ label: "${label}"${showDescription ? `, description: "${description}"` : ""} }
// un elemento de steps={[…]} en <Stepper>`,
  imports: ['import { Stepper } from "@/components/ds/stepper"'],
  id: "step-item",
  metadata: { nestable: true },
};
