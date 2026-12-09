import { Breadcrumb, BreadcrumbItem } from "@/registry/ds/breadcrumb";
import { Home } from "@/registry/ds/icons";

export default function BreadcrumbBasic() {
  return (
    <Breadcrumb>
      <BreadcrumbItem href="#" separator={false} icon={<Home />}>Inicio</BreadcrumbItem>
      <BreadcrumbItem href="#">Carreras</BreadcrumbItem>
      <BreadcrumbItem href="#">Ingeniería</BreadcrumbItem>
      <BreadcrumbItem current>Plan de estudios</BreadcrumbItem>
    </Breadcrumb>
  );
}
