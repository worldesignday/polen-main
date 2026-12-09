// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1236-2475
// source=registry/ds/input.tsx
// component=Input
// figma-ignore: Help icon (no existe en código), Affix (Filled/Plain es solo visual; en código el afijo siempre va en píldora)
import figma from "figma";

const instance = figma.selectedInstance;

// Rounded Input no es un componente aparte en código: es <Input radius="full"> con prefix / suffix
const label = instance.getString("Label");
const text = instance.getString("Text");
const prefix = instance.getString("Prefix");
const suffix = instance.getString("Suffix");
const hint = instance.getString("Hint");
const showPrefix = instance.getBoolean("Show prefix");
const showSuffix = instance.getBoolean("Show suffix");
const prefixIcon = instance.getBoolean("Prefix icon");
const suffixIcon = instance.getBoolean("Suffix icon");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const state = instance.getEnum("State", { Default: "default", Focused: "default", Filled: "filled", Disabled: "disabled", Error: "error", "Error focused": "error" });

const prefixSwap = instance.getInstanceSwap("Prefix icon swap");
const prefixIconCode = prefixSwap && prefixSwap.type === "INSTANCE" ? prefixSwap.executeTemplate().example : undefined;
const suffixSwap = instance.getInstanceSwap("Suffix icon swap");
const suffixIconCode = suffixSwap && suffixSwap.type === "INSTANCE" ? suffixSwap.executeTemplate().example : undefined;

const prefixProp = !showPrefix ? "" : prefixIcon && prefixIconCode ? figma.code` prefix={${prefixIconCode}}` : ` prefix="${prefix}"`;
const suffixProp = !showSuffix ? "" : suffixIcon && suffixIconCode ? figma.code` suffix={${suffixIconCode}}` : ` suffix="${suffix}"`;

export default {
  example: figma.code`<Input radius="full"${showLabel ? ` label="${label}"` : ` aria-label="${label}"`}${prefixProp}${suffixProp}${state === "filled" ? ` defaultValue="${text}"` : ` placeholder="${text}"`}${showHint && state !== "error" ? ` hint="${hint}"` : ""}${state === "error" ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: ['import { Input } from "@/components/ds/input"'],
  id: "rounded-input",
  metadata: { nestable: true },
};
