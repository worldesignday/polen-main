import { FileUpload } from "@/registry/ds/file-upload";
import { define, jsx } from "./types";

const accepts = { cualquiera: undefined, imágenes: "image/*", PDF: ".pdf" } as const;

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    accept: { type: "select", options: ["cualquiera", "imágenes", "PDF"], default: "cualquiera", label: "Acepta" },
    label: { type: "text", default: "Documentación" },
    hint: { type: "text", default: "Hasta 10 MB por archivo.", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    multiple: { type: "boolean", default: true, label: "Varios archivos" },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <div className="w-full max-w-md">
      <FileUpload
        size={v.size as never}
        label={v.label}
        hint={v.hint || undefined}
        error={v.error || undefined}
        accept={accepts[v.accept as keyof typeof accepts]}
        multiple={v.multiple}
        maxSize={10 * 1024 * 1024}
        disabled={v.disabled}
      >
        o arrastralos acá
      </FileUpload>
    </div>
  ),
  snippet: (v) =>
    jsx(
      "FileUpload",
      { size: v.size, label: v.label, hint: v.hint, error: v.error, accept: accepts[v.accept as keyof typeof accepts], multiple: v.multiple, maxSize: "{10 * 1024 * 1024}", disabled: v.disabled },
      { size: "md" },
      "o arrastralos acá",
    ),
});
