import { FileUpload } from "@/registry/ds/file-upload";

export default function FileUploadBasic() {
  return (
    <div className="w-full max-w-md">
      <FileUpload label="Documentación" accept=".pdf,image/*" multiple maxSize={10 * 1024 * 1024} hint="PDF o imagen, hasta 10 MB cada uno.">
        o arrastralos acá
      </FileUpload>
    </div>
  );
}
