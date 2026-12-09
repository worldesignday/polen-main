// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1637-1962
// source=registry/ds/calendar.tsx
// component=Calendar
import figma from "figma";

const instance = figma.selectedInstance;

const month = instance.getString("Month");
const range = instance.getEnum("Mode", { Single: false, Range: true });

// "octubre de 2026" → defaultMonth={new Date(2026, 9)}
const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const monthIndex = months.findIndex((m) => month.toLowerCase().startsWith(m));
const year = /\d{4}/.exec(month);
const defaultMonth = monthIndex >= 0 && year ? ` defaultMonth={new Date(${year[0]}, ${monthIndex})}` : "";

export default {
  example: range
    ? figma.code`<Calendar mode="range" value={range} onChange={setRange}${defaultMonth} />`
    : figma.code`<Calendar value={date} onChange={setDate}${defaultMonth} />`,
  imports: ['import { Calendar } from "@/components/ds/calendar"'],
  id: "calendar",
  metadata: { nestable: false },
};
