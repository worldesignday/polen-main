// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1392-11972
// source=registry/ds/tabs.tsx
// component=Tab
// figma-ignore: Icon trailing, Trailing swap (sin equivalente en código), Style, Size, Radius (los define el Tabs que lo contiene)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const hasIcon = instance.getBoolean("Icon leading");
const hasBadge = instance.getBoolean("Badge");
const state = instance.getEnum("State", { Default: "default", Hover: "default", Active: "active", Disabled: "disabled" });

const swap = instance.getInstanceSwap("Leading swap");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

export default {
  example: figma.code`<Tab value="…"${hasIcon && icon ? figma.code` icon={${icon}}` : ""}${hasBadge ? ' badge="…"' : ""}${state === "disabled" ? " disabled" : ""}>${label}</Tab>${state === "active" ? `
// activa: <Tabs defaultValue="…">` : ""}`,
  imports: ['import { Tab } from "@/components/ds/tabs"'],
  id: "tab-item",
  metadata: { nestable: true },
};
