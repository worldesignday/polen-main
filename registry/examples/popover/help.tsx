import { Button } from "@/registry/ds/button";
import { HelpCircle } from "@/registry/ds/icons";
import { Input } from "@/registry/ds/input";
import { Link } from "@/registry/ds/link";
import { Popover } from "@/registry/ds/popover";

/** Ayuda contextual: más que un Tooltip (texto largo, un link) y menos que una página. Se abre con clic o Enter, no con hover */
export default function PopoverHelp() {
  return (
    <div className="w-80">
      <Input
        label={
          <span className="inline-flex items-center gap-1.5">
            CBU o alias
            <Popover
              size="lg"
              side="right"
              title="Dónde lo encontrás"
              description="Son 22 dígitos, o el alias que elegiste en tu banco."
              trigger={<Button variant="text" size="sm" iconOnly={<HelpCircle />} aria-label="Ayuda sobre CBU o alias" className="-my-2 size-7" />}
            >
              <ol className="list-decimal space-y-1 pl-4 text-sm text-fg-muted">
                <li>Abrí la app de tu banco.</li>
                <li>Entrá a la cuenta y tocá «Datos» o «Compartir».</li>
                <li>Copiá el CBU completo o el alias.</li>
              </ol>
              <p className="pt-2 text-sm">
                <Link href="#" external>
                  Qué es un CBU
                </Link>
              </p>
            </Popover>
          </span>
        }
        placeholder="0000003100012345678901"
        inputMode="numeric"
      />
    </div>
  );
}
