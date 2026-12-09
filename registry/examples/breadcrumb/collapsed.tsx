import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem } from "@/registry/ds/breadcrumb";

export default function BreadcrumbCollapsed() {
  return (
    <div className="flex flex-col items-start gap-5">
      <Breadcrumb size="sm" label="Ruta, chica">
        <BreadcrumbItem href="#" separator={false}>Inicio</BreadcrumbItem>
        <BreadcrumbEllipsis />
        <BreadcrumbItem href="#">Ingeniería</BreadcrumbItem>
        <BreadcrumbItem current>Plan de estudios</BreadcrumbItem>
      </Breadcrumb>
      <Breadcrumb size="lg" label="Ruta, grande">
        <BreadcrumbItem href="#" separator={false}>Inicio</BreadcrumbItem>
        <BreadcrumbItem href="#">Carreras</BreadcrumbItem>
        <BreadcrumbItem current>Ingeniería</BreadcrumbItem>
      </Breadcrumb>
    </div>
  );
}
