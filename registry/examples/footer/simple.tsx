import { Footer, FooterBottom, FooterLegal, FooterLink } from "@/registry/ds/footer";

/** Sin columnas: solo la fila final. Para apps internas o páginas de flujo (login, checkout) */
export default function FooterSimple() {
  return (
    <div className="w-full overflow-hidden rounded-lg">
      <Footer variant="default" compact>
        <FooterBottom>
          <p>© 2026 Campus · Universidad</p>
          <FooterLegal>
            <FooterLink href="#">Privacidad</FooterLink>
            <FooterLink href="#">Términos</FooterLink>
            <FooterLink href="mailto:ayuda@campus.edu">Ayuda</FooterLink>
          </FooterLegal>
        </FooterBottom>
      </Footer>
    </div>
  );
}
