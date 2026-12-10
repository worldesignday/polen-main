/**
 * Estado de cada componente de FDS en sus tres frentes. Fuente única de la
 * página "Estado de componentes" — actualizar acá al avanzar.
 *   done     listo y verificado
 *   wip      existe pero le falta algo (ver `note`)
 *   planned  todavía no existe
 */
export type Stage = "done" | "wip" | "planned";

export interface ComponentStatus {
  name: string;
  category: "Acciones" | "Formularios" | "Feedback" | "Navegación" | "Overlays" | "Contenedores" | "Layout";
  figma: Stage;
  code: Stage;
  docs: Stage;
  href?: string;
  note?: string;
}

const inter = "Color en roles semánticos. Falta pasar textos de Inter a PP Neue Montreal.";

export const componentStatus: ComponentStatus[] = [
  { name: "Button", category: "Acciones", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/button", note: "Solo rol primary por ahora. loading, fullWidth y href existen en código; falta sumarlos al set de Figma." },
  { name: "Link", category: "Acciones", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/link", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Input", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/input", note: "Código: Default, Leading/Trailing text y Trailing button; faltan dropdowns, Payment y Tags. Figma: unificar error (Destructive → State), agregar Hover, Inter → PP Neue." },
  { name: "Rounded Input", category: "Formularios", figma: "wip", code: "planned", docs: "planned", note: inter },
  { name: "Textarea", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/textarea", note: inter },
  { name: "Input Code (OTP)", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/input-code", note: inter },
  { name: "Select", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/select", note: "Falta estado Hover." },
  { name: "Multi-select", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/select#selección-múltiple" },
  { name: "Checkbox", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/checkbox" },
  { name: "Radio", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/radio" },
  { name: "Combobox", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/combobox", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Number field", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/number-field", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Slider", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/slider", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Toggle group", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/toggle-group", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Switch", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/switch", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Date picker", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/date-picker", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "File upload", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/file-upload", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },

  { name: "Alert", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/alert", note: inter },
  { name: "Toast", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/toast", note: inter },
  { name: "Banner", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/alert#banner", note: inter },
  { name: "Badge", category: "Feedback", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/badge" },
  { name: "Badge Group", category: "Feedback", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/badge#badge-group" },
  { name: "Chip", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/badge#chip--link", note: "Set reparado (ejes unificados). Falta aplicar text styles PP Neue." },
  { name: "Tooltip", category: "Feedback", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/tooltip" },
  { name: "Spinner", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/spinner", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Skeleton", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/skeleton", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Progress", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/progress", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Empty state", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/empty-state", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Tabs", category: "Navegación", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/tabs" },
  { name: "Breadcrumb", category: "Navegación", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/breadcrumb" },
  { name: "Pagination", category: "Navegación", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/pagination" },
  { name: "Menu / Dropdown", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/menu", note: "Dropdown menu construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Stepper", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/stepper", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Navbar", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/navbar", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Sidebar", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/sidebar", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Footer", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/footer", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },

  { name: "Modal", category: "Overlays", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/modal", note: inter + " Radius y padding sin variable." },
  { name: "Drawer", category: "Overlays", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/drawer", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Popover", category: "Overlays", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/popover", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Card", category: "Contenedores", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/card", note: inter + " Dividir las 19 variantes en familias." },
  { name: "Accordion", category: "Contenedores", figma: "done", code: "done", docs: "done", href: "/especialidades/digital/componentes/accordion" },
  { name: "Avatar", category: "Contenedores", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/avatar", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Table", category: "Contenedores", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/table", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Divider", category: "Layout", figma: "wip", code: "done", docs: "done", href: "/especialidades/digital/componentes/divider", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
];
