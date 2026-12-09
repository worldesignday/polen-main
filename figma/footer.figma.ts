// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1642-2045
// source=registry/ds/footer.tsx
// component=Footer
import figma from "figma";

const instance = figma.selectedInstance;

const brand = instance.getString("Brand");
const copyright = instance.getString("Copyright");
const description = instance.getString("Description");
const showSocial = instance.getBoolean("Show social");
// Simple es solo la fila final: en código, <Footer compact> con FooterBottom
const simple = instance.getEnum("Type", { Columns: false, Simple: true });
const variant = instance.getEnum("Variant", { Subtle: "subtle", Default: "default" });

// Columnas: cada texto "Title" abre una columna y los .Footer link siguientes caen adentro
const columns: unknown[] = [];
const legal: unknown[] = [];
let current: unknown[] | null = null;
const closeColumn = () => {
  if (current) columns.push(figma.code`${current}    </FooterColumn>
`);
  current = null;
};
for (const layer of instance.findLayers((n) => (n.type === "TEXT" && n.name === "Title") || (n.type === "INSTANCE" && (n.name === "Link" || n.name === "Legal link")))) {
  if (layer.type === "TEXT") {
    closeColumn();
    current = [`    <FooterColumn title="${layer.textContent}">
`];
  } else if (layer.type === "INSTANCE") {
    const label = layer.getString("Label");
    const external = layer.getEnum("External", { False: false, True: true });
    const link = figma.code`<FooterLink href="#"${external ? " external" : ""}>${label}</FooterLink>
`;
    if (layer.name === "Legal link") legal.push(figma.code`      ${link}`);
    else if (current) current.push(figma.code`      ${link}`);
  }
}
closeColumn();
if (!columns.length) columns.push(`    {/* <FooterColumn title="…">…</FooterColumn> */}
`);

const bottom = figma.code`  <FooterBottom>
    <p>${copyright}</p>${legal.length ? figma.code`
    <FooterLegal>
${legal}    </FooterLegal>` : ""}
  </FooterBottom>
`;

export default {
  example: simple
    ? figma.code`<Footer compact${variant !== "subtle" ? ` variant="${variant}"` : ""}>
${bottom}</Footer>`
    : figma.code`<Footer${variant !== "subtle" ? ` variant="${variant}"` : ""}>
  <FooterColumns>
    <FooterBrand logo={<Logo />} name="${brand}" description="${description}"${showSocial ? `>
      <FooterSocial>
        {/* <FooterSocialLink href="…" label="…">icono</FooterSocialLink> */}
      </FooterSocial>
    </FooterBrand>` : " />"}
${columns}  </FooterColumns>
${bottom}</Footer>`,
  imports: ['import { Footer, FooterBottom, FooterBrand, FooterColumn, FooterColumns, FooterLegal, FooterLink, FooterSocial } from "@/components/ds/footer"'],
  id: "footer",
  metadata: { nestable: false },
};
