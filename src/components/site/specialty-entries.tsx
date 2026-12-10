import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/registry/ds/button";

/**
 * Entradas a las especialidades (capa 2) en la home.
 * Cada especialidad tiene su paleta: se reasignan las variables del rol
 * `primary` dentro de la tarjeta, así el Button del sistema y los tintes
 * toman ese color sin componentes nuevos. Los pasos se eligieron para que
 * el texto del botón cumpla contraste AA (4.5:1) en claro y en oscuro.
 */

type Ramp = "orange" | "blue" | "violet" | "pink" | "green";

export function palette(ramp: Ramp, fg: "white" | "black"): CSSProperties {
  const v = (step: number) => `var(--${ramp}-${step})`;
  return {
    "--primary": v(9),
    "--primary-hover": v(10),
    "--primary-active": v(10),
    "--primary-fg": `var(--base-${fg})`,
    "--primary-accent": v(11),
    "--primary-accent-hover": v(12),
    "--primary-accent-active": v(12),
    "--primary-faint": v(2),
    "--primary-subtle": v(3),
    "--primary-subtle-hover": v(4),
    "--primary-subtle-active": v(5),
    "--primary-border": v(6),
    "--primary-border-strong": v(8),
    "--primary-text": v(12),
  } as CSSProperties;
}

/** Iconos duocolor del set de Polen (public/icons/duocolor), en línea para heredar el color */
const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const icons = {
  digital: (
    <Icon>
      <path opacity="0.4" d="M8 21H16M12 17V21" />
      <path d="M2 7.8C2 6.12 2 5.28 2.33 4.64C2.61 4.07 3.07 3.61 3.64 3.33C4.28 3 5.12 3 6.8 3H17.2C18.88 3 19.72 3 20.36 3.33C20.93 3.61 21.39 4.07 21.67 4.64C22 5.28 22 6.12 22 7.8V12.2C22 13.88 22 14.72 21.67 15.36C21.39 15.93 20.93 16.39 20.36 16.67C19.72 17 18.88 17 17.2 17H6.8C5.12 17 4.28 17 3.64 16.67C3.07 16.39 2.61 15.93 2.33 15.36C2 14.72 2 13.88 2 12.2V7.8Z" />
    </Icon>
  ),
  editorial: (
    <Icon>
      <path opacity="0.4" d="M22 6.2C22 5.08 22 4.52 21.78 4.09C21.59 3.72 21.28 3.41 20.91 3.22C20.48 3 19.92 3 18.8 3H18.4C16.16 3 15.04 3 14.18 3.44C13.43 3.82 12.82 4.43 12.44 5.18C12 6.04 12 7.16 12 9.4V21L12.1 20.85C12.79 19.81 13.14 19.29 13.6 18.91C14.01 18.58 14.48 18.33 14.98 18.17C15.55 18 16.17 18 17.43 18H18.8C19.92 18 20.48 18 20.91 17.78C21.28 17.59 21.59 17.28 21.78 16.91C22 16.48 22 15.92 22 14.8V6.2Z" />
      <path d="M2 6.2C2 5.08 2 4.52 2.22 4.09C2.41 3.72 2.72 3.41 3.09 3.22C3.52 3 4.08 3 5.2 3H5.6C7.84 3 8.96 3 9.82 3.44C10.57 3.82 11.18 4.43 11.56 5.18C12 6.04 12 7.16 12 9.4V21L11.9 20.85C11.21 19.81 10.86 19.29 10.4 18.91C9.99 18.58 9.52 18.33 9.02 18.17C8.45 18 7.83 18 6.57 18H5.2C4.08 18 3.52 18 3.09 17.78C2.72 17.59 2.41 17.28 2.22 16.91C2 16.48 2 15.92 2 14.8V6.2Z" />
    </Icon>
  ),
  grafico: (
    <Icon>
      <path opacity="0.4" d="M20.13 10.87C19.74 11.26 19.54 11.46 19.31 11.54C19.11 11.6 18.89 11.6 18.69 11.54C18.46 11.46 18.26 11.26 17.87 10.87L13.13 6.13C12.74 5.74 12.54 5.54 12.46 5.31C12.4 5.11 12.4 4.89 12.46 4.69C12.54 4.46 12.74 4.26 13.13 3.87L13.87 3.13C14.26 2.74 14.46 2.54 14.69 2.46C14.89 2.4 15.11 2.4 15.31 2.46C15.54 2.54 15.74 2.74 16.13 3.13L20.87 7.87C21.26 8.26 21.46 8.46 21.54 8.69C21.6 8.89 21.6 9.11 21.54 9.31C21.46 9.54 21.26 9.74 20.87 10.13L20.13 10.87Z" />
      <path d="M2 22L5.26 8.49C5.35 8.13 5.39 7.95 5.48 7.81C5.57 7.68 5.68 7.57 5.81 7.5C5.96 7.41 6.14 7.37 6.5 7.3L13 6L18 11L16.7 17.5C16.63 17.86 16.59 18.04 16.5 18.19C16.43 18.32 16.32 18.43 16.19 18.52C16.05 18.61 15.87 18.65 15.51 18.74L2 22ZM2 22L9.59 14.41M11 11C12.1 11 13 11.9 13 13C13 14.1 12.1 15 11 15C9.9 15 9 14.1 9 13C9 11.9 9.9 11 11 11Z" />
    </Icon>
  ),
  audiovisual: (
    <Icon>
      <path opacity="0.4" d="M9 3L8 8M16 3L15 8" />
      <path d="M22 8H2M6.8 21H17.2C18.88 21 19.72 21 20.36 20.67C20.93 20.39 21.39 19.93 21.67 19.36C22 18.72 22 17.88 22 16.2V7.8C22 6.12 22 5.28 21.67 4.64C21.39 4.07 20.93 3.61 20.36 3.33C19.72 3 18.88 3 17.2 3H6.8C5.12 3 4.28 3 3.64 3.33C3.07 3.61 2.61 4.07 2.33 4.64C2 5.28 2 6.12 2 7.8V16.2C2 17.88 2 18.72 2.33 19.36C2.61 19.93 3.07 20.39 3.64 20.67C4.28 21 5.12 21 6.8 21Z" />
    </Icon>
  ),
  voz: (
    <Icon>
      <path opacity="0.4" d="M19 10V12C19 15.87 15.87 19 12 19M5 10V12C5 15.87 8.13 19 12 19M12 19V22M8 22H16" />
      <path d="M9 5C9 3.34 10.34 2 12 2C13.66 2 15 3.34 15 5V12C15 13.66 13.66 15 12 15C10.34 15 9 13.66 9 12V5Z" />
    </Icon>
  ),
};

const arrow = (
  <Icon>
    <path opacity="0.4" d="M5 12H19" />
    <path d="M12 5L19 12L12 19" />
  </Icon>
);

export interface Specialty {
  id: keyof typeof icons;
  name: string;
  text: string;
  /** Qué encuentra (o encontrará) en la especialidad */
  includes: string[];
  /** Sin href: la especialidad aún no tiene contenido */
  href?: string;
  /** Sin paleta: usa el primary de Polen (Digital es el origen del sistema) */
  style?: CSSProperties;
  featured?: boolean;
}

/** Gráfico va primero: es la especialidad que más usa la comunidad UEB */
export const specialties: Specialty[] = [
  {
    id: "grafico",
    name: "Gráfico",
    text: "Piezas impresas, papelería, señalética y publicaciones: donde la marca se ve todos los días.",
    includes: ["Papelería institucional", "Piezas impresas y publicidad", "Señalética y espacios", "Publicaciones y libros", "Plantillas descargables"],
    style: palette("orange", "black"),
    featured: true,
  },
  {
    id: "digital",
    name: "Digital / UX",
    text: "Tokens, componentes web, patrones y motion, los mismos en Figma y en código.",
    includes: ["Fundamentos: color, tipografía, espaciado e iconos", "Componentes web", "Patrones de interfaz", "Motion", "Code Connect con Figma"],
    href: "/especialidades/digital",
  },
  {
    id: "editorial",
    name: "Editorial",
    text: "Voz, mayúsculas, botones, errores, números y fechas.",
    includes: ["Voz institucional", "Mayúsculas", "Botones y acciones", "Mensajes de error", "Números, fechas y unidades"],
    href: "/especialidades/editorial",
    style: palette("blue", "white"),
  },
  {
    id: "audiovisual",
    name: "Audiovisual",
    text: "Cortinillas, créditos, subtítulos y motion de marca.",
    includes: ["Cortinillas de entrada y cierre", "Créditos y rótulos", "Subtítulos", "Motion de marca"],
    style: palette("violet", "white"),
  },
  {
    id: "voz",
    name: "Voz y sonido",
    text: "Locución, firma sonora y podcasts.",
    includes: ["Locución institucional", "Firma sonora", "Podcasts"],
    style: palette("pink", "black"),
  },
];

export const specialtyIcon = (id: Specialty["id"]) => icons[id];
export { arrow as arrowIcon };

/** Etiqueta de estado para lo que aún no tiene contenido */
export function ComingSoon() {
  return (
    <span className="inline-flex h-8 items-center gap-2 rounded-full border border-primary-border bg-primary-subtle px-3 text-sm font-medium text-primary-text">
      <span className="size-2 rounded-full bg-primary" aria-hidden />
      Próximamente
    </span>
  );
}

/** Botón principal de cada especialidad: entra si hay contenido; si no, lleva a lo que incluirá (relleno si es la destacada) */
export function SpecialtyCta({ s, size = "lg" }: { s: Specialty; size?: "md" | "lg" | "xl" }) {
  const short = s.name.split(" ")[0];
  return s.href ? (
    <Button href={s.href} size={size} iconMode="outside" iconRight={arrow}>
      Entrar a {short}
    </Button>
  ) : (
    <Button href={`/especialidades#${s.id}`} variant={s.featured ? "fill" : "tonal"} size={size} iconMode="outside" iconRight={arrow}>
      Ver qué incluirá
    </Button>
  );
}

export function SpecialtyEntries() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {specialties.map((s) => (
        <li
          key={s.id}
          style={s.style}
          className={`flex flex-col gap-4 rounded-2xl border border-primary-border bg-primary-faint p-6 ${
            s.featured ? "sm:col-span-2 sm:p-8" : ""
          }`}
        >
          <span className="flex items-start justify-between gap-3">
            <span
              className={`flex items-center justify-center rounded-xl bg-primary text-primary-fg ${
                s.featured ? "size-16 [&_svg]:size-8" : "size-12 [&_svg]:size-6"
              }`}
            >
              {icons[s.id]}
            </span>
            {!s.href && <ComingSoon />}
          </span>
          <span className="flex flex-col gap-1">
            <span className={`font-semibold text-fg ${s.featured ? "text-heading-xs" : "text-lg"}`}>{s.name}</span>
            <span className={`text-fg-muted ${s.featured ? "max-w-md text-md" : "text-sm"}`}>{s.text}</span>
          </span>
          <span className="mt-auto pt-2">
            <SpecialtyCta s={s} size={s.featured ? "xl" : "lg"} />
          </span>
        </li>
      ))}
    </ul>
  );
}
