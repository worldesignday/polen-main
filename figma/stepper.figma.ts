// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1610-1826
// source=registry/ds/stepper.tsx
// component=Stepper
import figma from "figma";

const instance = figma.selectedInstance;

const orientation = instance.getEnum("Orientation", { Horizontal: "horizontal", Vertical: "vertical" });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });

// Los pasos son .Step item anidados: en código son objetos del array `steps` y `current` es el índice (desde 0) del paso actual
const steps: string[] = [];
let current = -1;
let done = 0;
for (const step of instance.findLayers((n) => n.type === "INSTANCE" && n.name.startsWith("Step"))) {
  if (step.type !== "INSTANCE") continue;
  const label = step.getString("Label");
  const description = step.getString("Description");
  const showDescription = step.getBoolean("Show description");
  const state = step.getEnum("State", { Done: "done", Current: "current", Todo: "todo" });
  if (state === "current" && current < 0) current = steps.length;
  if (state === "done") done++;
  steps.push(`    { label: "${label}"${showDescription ? `, description: "${description}"` : ""} },
`);
}
if (!steps.length) steps.push(`    { label: "…", description: "…" },
`);
if (current < 0) current = done;

export default {
  example: figma.code`<Stepper
  steps={[
${steps.join("")}  ]}
  current={${current}}
  label="Progreso"${orientation !== "horizontal" ? `
  orientation="${orientation}"` : ""}${size !== "md" ? `
  size="${size}"` : ""}
/>`,
  imports: ['import { Stepper } from "@/components/ds/stepper"'],
  id: "stepper",
  metadata: { nestable: false },
};
