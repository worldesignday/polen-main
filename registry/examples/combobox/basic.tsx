import { Combobox } from "@/registry/ds/combobox";

const carreras = ["Administración", "Arquitectura", "Biología", "Ciencia de Datos", "Comunicación", "Contador Público", "Derecho", "Diseño Gráfico", "Economía", "Enfermería", "Ingeniería Civil", "Ingeniería en Sistemas", "Medicina", "Psicología", "Relaciones Internacionales"].map((c) => ({ label: c, value: c.toLowerCase().replace(/\s+/g, "-") }));

export default function ComboboxBasic() {
  return (
    <div className="w-80">
      <Combobox label="Carrera" options={carreras} placeholder="Escribí para buscar…" hint="15 carreras. Escribí las primeras letras." />
    </div>
  );
}
