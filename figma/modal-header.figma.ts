// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1411-13144
// source=registry/ds/modal.tsx
// component=ModalHeader
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const showSubtitle = instance.getBoolean("Show subtitle");
const showClose = instance.getBoolean("Show close");
// Icon left / Icon center usan `icon` (+ align); Illustration, Media y Banner usan `media`
const type = instance.getEnum("Type", { Plain: "plain", "Icon left": "icon", "Icon center": "icon-center", Illustration: "media", Media: "media", Banner: "media" });

const swap = instance.getInstanceSwap("Icon swap");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

export default {
  example: figma.code`<ModalHeader title="${title}"${showSubtitle ? ` subtitle="${subtitle}"` : ""}${(type === "icon" || type === "icon-center") && icon ? figma.code` icon={${icon}}` : ""}${type === "icon-center" ? ' align="center"' : ""}${type === "media" ? ' media={<img src="…" alt="" />}' : ""}${showClose ? "" : " closable={false}"} />`,
  imports: ['import { ModalHeader } from "@/components/ds/modal"'],
  id: "modal-header",
  metadata: { nestable: true },
};
