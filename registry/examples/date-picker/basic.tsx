import { DatePicker } from "@/registry/ds/date-picker";

export default function DatePickerBasic() {
  return (
    <div className="w-72">
      <DatePicker label="Fecha de nacimiento" hint="Como figura en tu DNI." max={new Date()} />
    </div>
  );
}
