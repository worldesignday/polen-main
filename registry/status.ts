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
  { name: "Button", category: "Acciones", figma: "wip", code: "done", docs: "done", href: "/docs/components/button", note: "Solo rol primary por ahora. loading, fullWidth y href existen en código; falta sumarlos al set de Figma." },
  { name: "Link", category: "Acciones", figma: "wip", code: "done", docs: "done", href: "/docs/components/link", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Input", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/input", note: "Código: Default, Leading/Trailing text y Trailing button; faltan dropdowns, Payment y Tags. Figma: unificar error (Destructive → State), agregar Hover, Inter → PP Neue." },
  { name: "Rounded Input", category: "Formularios", figma: "wip", code: "planned", docs: "planned", note: inter },
  { name: "Textarea", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/textarea", note: inter },
  { name: "Input Code (OTP)", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/input-code", note: inter },
  { name: "Select", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/docs/components/select", note: "Falta estado Hover." },
  { name: "Multi-select", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/docs/components/select#selección-múltiple" },
  { name: "Checkbox", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/docs/components/checkbox" },
  { name: "Radio", category: "Formularios", figma: "done", code: "done", docs: "done", href: "/docs/components/radio" },
  { name: "Combobox", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/combobox", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Number field", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/number-field", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Slider", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/slider", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Toggle group", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/toggle-group", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Switch", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/switch", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Date picker", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/date-picker", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "File upload", category: "Formularios", figma: "wip", code: "done", docs: "done", href: "/docs/components/file-upload", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },

  { name: "Alert", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/alert", note: inter },
  { name: "Toast", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/toast", note: inter },
  { name: "Banner", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/alert#banner", note: inter },
  { name: "Badge", category: "Feedback", figma: "done", code: "done", docs: "done", href: "/docs/components/badge" },
  { name: "Badge Group", category: "Feedback", figma: "done", code: "done", docs: "done", href: "/docs/components/badge#badge-group" },
  { name: "Chip", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/badge#chip--link", note: "Set reparado (ejes unificados). Falta aplicar text styles PP Neue." },
  { name: "Tooltip", category: "Feedback", figma: "done", code: "done", docs: "done", href: "/docs/components/tooltip" },
  { name: "Spinner", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/spinner", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Skeleton", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/skeleton", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Progress", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/progress", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Empty state", category: "Feedback", figma: "wip", code: "done", docs: "done", href: "/docs/components/empty-state", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Tabs", category: "Navegación", figma: "done", code: "done", docs: "done", href: "/docs/components/tabs" },
  { name: "Breadcrumb", category: "Navegación", figma: "done", code: "done", docs: "done", href: "/docs/components/breadcrumb" },
  { name: "Pagination", category: "Navegación", figma: "done", code: "done", docs: "done", href: "/docs/components/pagination" },
  { name: "Menu / Dropdown", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/docs/components/menu", note: "Dropdown menu construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Stepper", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/docs/components/stepper", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Navbar", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/docs/components/navbar", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Sidebar", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/docs/components/sidebar", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },
  { name: "Footer", category: "Navegación", figma: "wip", code: "done", docs: "done", href: "/docs/components/footer", note: "Construido en Figma (12 oct) con el spec de la página. Falta aplicar text styles PP Neue." },

  { name: "Modal", category: "Overlays", figma: "wip", code: "done", docs: "done", href: "/docs/components/modal", note: inter + " Radius y padding sin variable." },
  { name: "Drawer", category: "Overlays", figma: "wip", code: "done", docs: "done", href: "/docs/components/drawer", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Popover", category: "Overlays", figma: "wip", code: "done", docs: "done", href: "/docs/components/popover", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Card", category: "Contenedores", figma: "wip", code: "done", docs: "done", href: "/docs/components/card", note: inter + " Dividir las 19 variantes en familias." },
  { name: "Accordion", category: "Contenedores", figma: "done", code: "done", docs: "done", href: "/docs/components/accordion" },
  { name: "Avatar", category: "Contenedores", figma: "wip", code: "done", docs: "done", href: "/docs/components/avatar", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
  { name: "Table", category: "Contenedores", figma: "wip", code: "done", docs: "done", href: "/docs/components/table", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },

  { name: "Divider", category: "Layout", figma: "wip", code: "done", docs: "done", href: "/docs/components/divider", note: "Construido en Figma (22 sep). Falta aplicar text styles PP Neue." },
];
