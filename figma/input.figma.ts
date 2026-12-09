// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1262-2191
// source=registry/ds/input.tsx
// component=Input
// figma-ignore: Help icon, Field help (los íconos de ayuda no existen en código), Card icon swap, Tag 2 (Payment y Tags siguen pendientes en código)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const text = instance.getString("Text");
const hint = instance.getString("Hint");
const affix = instance.getString("Affix");
const buttonLabel = instance.getString("Button label");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const showLeft = instance.getBoolean("Icon left");
const showRight = instance.getBoolean("Icon right");
const buttonIcon = instance.getBoolean("Button icon");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
// Destructive marca el campo inválido: en código, pasar `error` con el mensaje
const destructive = instance.getEnum("Destructive", { False: false, True: true });
// Focused es automático; Filled escribe el valor
const state = instance.getEnum("State", { Placeholder: "placeholder", Filled: "filled", Focused: "placeholder", Disabled: "disabled" });
const type = instance.getEnum("Type", { Default: "default", "Leading text": "leading-text", "Trailing button": "trailing-button", "Leading dropdown": "pending", "Trailing dropdown": "pending", "Payment input": "pending", Tags: "pending" });
const typeName = instance.getEnum("Type", { Default: "Default", "Leading text": "Leading text", "Trailing button": "Trailing button", "Leading dropdown": "Leading dropdown", "Trailing dropdown": "Trailing dropdown", "Payment input": "Payment input", Tags: "Tags" });

const leftSwap = instance.getInstanceSwap("Icon left swap");
const left = leftSwap && leftSwap.type === "INSTANCE" ? leftSwap.executeTemplate().example : undefined;
const rightSwap = instance.getInstanceSwap("Icon right swap");
const right = rightSwap && rightSwap.type === "INSTANCE" ? rightSwap.executeTemplate().example : undefined;
const buttonSwap = instance.getInstanceSwap("Button icon swap");
const buttonIconCode = buttonSwap && buttonSwap.type === "INSTANCE" ? buttonSwap.executeTemplate().example : undefined;

const action = type === "trailing-button" ? figma.code` action={<Button variant="text" size="sm"${buttonIcon && buttonIconCode ? figma.code` iconLeft={${buttonIconCode}}` : ""}>${buttonLabel}</Button>}` : "";

export default {
  example: figma.code`<Input${showLabel ? ` label="${label}"` : ` aria-label="${label}"`}${type === "leading-text" ? ` prefix="${affix}"` : ""}${showLeft && left ? figma.code` iconLeft={${left}}` : ""}${showRight && right ? figma.code` iconRight={${right}}` : ""}${state === "filled" ? ` defaultValue="${text}"` : ` placeholder="${text}"`}${action}${showHint && !destructive ? ` hint="${hint}"` : ""}${destructive ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />${type === "pending" ? `
// El tipo "${typeName}" todavía no existe en código: se arma sobre el Input base` : ""}`,
  imports: type === "trailing-button" ? ['import { Input } from "@/components/ds/input"', 'import { Button } from "@/components/ds/button"'] : ['import { Input } from "@/components/ds/input"'],
  id: "input",
  metadata: { nestable: true },
};
