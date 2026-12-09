import { Combobox } from "@/registry/ds/combobox";

const materias = ["Cálculo I", "Cálculo II", "Física I", "Física II", "Programación", "Álgebra", "Química", "Estadística", "Inglés técnico"].map((m) => ({ label: m, value: m }));

export default function ComboboxMultiple() {
  return (
    <div className="w-96">
      <Combobox multiple label="Materias a cursar" options={materias} defaultValue={["Cálculo I", "Programación"]} placeholder="Agregar materia…" hint="Hasta 6 por semestre." />
    </div>
  );
}
