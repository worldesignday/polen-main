import { Footer, FooterBottom, FooterBrand, FooterColumn, FooterColumns, FooterLegal, FooterLink, FooterSocial, FooterSocialLink } from "@/registry/ds/footer";
import { Globe, Mail } from "@/registry/ds/icons";
import { block, define, jsx } from "./types";

const columns = [
  { title: "Académico", links: ["Carreras", "Calendario", "Biblioteca"] },
  { title: "Ayuda", links: ["Preguntas frecuentes", "Contacto", "Estado del sistema"] },
];

export default define({
  controls: {
    variant: { type: "select", options: ["subtle", "default"], default: "subtle" },
    columns: { type: "boolean", default: true, label: "Columnas" },
    brand: { type: "boolean", default: true, label: "Marca" },
    social: { type: "boolean", default: true, label: "Redes" },
    external: { type: "boolean", default: false, label: "Un link externo" },
  },
  render: (v) => (
    <div className="w-full overflow-hidden rounded-lg">
      <Footer variant={v.variant as never} compact={!v.columns}>
        {v.columns && (
          <FooterColumns>
            {v.brand && (
              <FooterBrand name="Campus" description="Materias, inscripciones y certificados en un solo lugar.">
                {v.social && (
                  <FooterSocial>
                    <FooterSocialLink href="https://example.edu" label="Sitio institucional">
                      <Globe />
                    </FooterSocialLink>
                    <FooterSocialLink href="mailto:hola@campus.edu" label="Escribinos">
                      <Mail />
                    </FooterSocialLink>
                  </FooterSocial>
                )}
              </FooterBrand>
            )}
            {columns.map((c) => (
              <FooterColumn key={c.title} title={c.title}>
                {c.links.map((l, i) => (
                  <FooterLink key={l} href="#" external={v.external && i === c.links.length - 1}>
                    {l}
                  </FooterLink>
                ))}
              </FooterColumn>
            ))}
          </FooterColumns>
        )}
        <FooterBottom>
          <p>© 2026 Campus · Universidad</p>
          <FooterLegal>
            <FooterLink href="#">Privacidad</FooterLink>
            <FooterLink href="#">Términos</FooterLink>
          </FooterLegal>
        </FooterBottom>
      </Footer>
    </div>
  ),
  snippet: (v) =>
    block("Footer", { variant: v.variant, compact: !v.columns }, { variant: "subtle" }, [
      ...(v.columns
        ? [
            block("FooterColumns", {}, {}, [
              ...(v.brand
                ? [
                    v.social
                      ? block("FooterBrand", { logo: "{<Logo />}", name: "Campus", description: "Materias, inscripciones y certificados en un solo lugar." }, {}, [
                          block("FooterSocial", {}, {}, ['<FooterSocialLink href="https://example.edu" label="Sitio institucional">\n  <Globe />\n</FooterSocialLink>']),
                        ])
                      : jsx("FooterBrand", { logo: "{<Logo />}", name: "Campus", description: "Materias, inscripciones y certificados en un solo lugar." }, {}),
                  ]
                : []),
              ...columns.map((c) =>
                block(
                  "FooterColumn",
                  { title: c.title },
                  {},
                  c.links.map((l, i) => jsx("FooterLink", { href: "#", external: v.external && i === c.links.length - 1 }, {}, l)),
                ),
              ),
            ]),
          ]
        : []),
      block("FooterBottom", {}, {}, ["<p>© 2026 Campus · Universidad</p>", block("FooterLegal", {}, {}, ['<FooterLink href="/privacidad">Privacidad</FooterLink>', '<FooterLink href="/terminos">Términos</FooterLink>'])]),
    ]),
});
