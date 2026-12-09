// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1636-1998
// source=registry/ds/file-upload.tsx
// component=FileUpload
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const hint = instance.getString("Hint");
const constraints = instance.getString("Constraints");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
// Con archivos: el valor es la lista de File del estado
const showFiles = instance.getBoolean("Show files");
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
// Dragging es automático; Error muestra el hint como mensaje
const state = instance.getEnum("State", { Default: "default", Dragging: "default", Error: "error", Disabled: "disabled" });

export default {
  example: figma.code`<FileUpload${showLabel ? ` label="${label}"` : ` aria-label="${label}"`} accept="…" multiple${showFiles ? " value={files} onChange={setFiles}" : ""}${showHint && state !== "error" ? ` hint="${hint}"` : ""}${state === "error" ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />
// "${constraints}": se define con accept y maxSize`,
  imports: ['import { FileUpload } from "@/components/ds/file-upload"'],
  id: "file-upload",
  metadata: { nestable: true },
};
