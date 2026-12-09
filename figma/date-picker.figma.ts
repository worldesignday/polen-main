// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1637-2524
// source=registry/ds/date-picker.tsx
// component=DatePicker
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const value = instance.getString("Value");
const hint = instance.getString("Hint");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
// Focus y Open son automáticos; Error muestra el hint como mensaje
const state = instance.getEnum("State", { Default: "default", Focus: "default", Open: "default", Error: "error", Disabled: "disabled" });

// "dd/mm/aaaa" es el placeholder por defecto; una fecha real se parsea con parseDate
const hasDate = /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(value);

export default {
  example: figma.code`<DatePicker${showLabel ? ` label="${label}"` : ` aria-label="${label}"`}${hasDate ? ` defaultValue={parseDate("${value}")}` : ""}${showHint && state !== "error" ? ` hint="${hint}"` : ""}${state === "error" ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: hasDate ? ['import { DatePicker, parseDate } from "@/components/ds/date-picker"'] : ['import { DatePicker } from "@/components/ds/date-picker"'],
  id: "date-picker",
  metadata: { nestable: true },
};
