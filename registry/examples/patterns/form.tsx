"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { Checkbox } from "@/registry/ds/checkbox";
import { Input } from "@/registry/ds/input";
import { Radio, RadioGroup } from "@/registry/ds/radio";
import { Select } from "@/registry/ds/select";

export default function PatternForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const bad = sent && !/@/.test(email);
  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <Input label="Nombre completo" autoComplete="name" required placeholder="Como figura en tu DNI" />
      <Input
        label="Correo institucional"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={bad ? "Falta el @ — usá tu correo @universidad.edu." : undefined}
        hint={bad ? undefined : "Te enviamos ahí la confirmación."}
      />
      <Select label="Sede" required options={[{ label: "Campus Norte", value: "n" }, { label: "Campus Centro", value: "c" }, { label: "Virtual", value: "v" }]} />
      <RadioGroup label="Jornada" defaultValue="m" orientation="horizontal" name="jornada">
        <Radio value="m" label="Mañana" />
        <Radio value="t" label="Tarde" />
        <Radio value="n" label="Noche" />
      </RadioGroup>
      <Checkbox required label="Acepto el reglamento académico" />
      <div className="flex justify-end gap-3 pt-1">
        <Button variant="text" type="reset" onClick={() => { setSent(false); setEmail(""); }}>Cancelar</Button>
        <Button type="submit">Inscribirme</Button>
      </div>
    </form>
  );
}
