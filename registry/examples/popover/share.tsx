"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { ArrowUpRight } from "@/registry/ds/icons";
import { Input } from "@/registry/ds/input";
import { Popover } from "@/registry/ds/popover";
import { Switch } from "@/registry/ds/switch";

/** Controlado: `open` lo maneja el padre, así el estado interno (copiado) se reinicia al cerrar */
export default function PopoverShare() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const link = "campus.edu/m/MAT201";

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setCopied(false);
      }}
      side="bottom"
      align="start"
      size="lg"
      title="Compartir materia"
      closable
      trigger={
        <Button variant="stroke" iconLeft={<ArrowUpRight />}>
          Compartir
        </Button>
      }
    >
      <div className="flex flex-col gap-4">
        <Input
          size="sm"
          aria-label="Enlace"
          readOnly
          value={link}
          action={
            <Button
              size="sm"
              variant="tonal"
              onClick={() => {
                navigator.clipboard?.writeText(link).catch(() => {});
                setCopied(true);
              }}
            >
              {copied ? "Copiado" : "Copiar"}
            </Button>
          }
        />
        <Switch size="sm" label="Cualquiera con el enlace puede ver" supporting="Si lo apagás, solo alumnos inscriptos." defaultChecked />
        <p className="sr-only" aria-live="polite">
          {copied ? "Enlace copiado" : ""}
        </p>
      </div>
    </Popover>
  );
}
