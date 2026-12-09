"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "./icons";

/**
 * Calendar — componente NUEVO. Grilla de un mes para elegir una fecha o un
 * rango. Sigue el patrón APG de date picker: una sola parada de Tab en los
 * días, flechas para moverse, PageUp/Down cambia el mes, Home/End la semana.
 *   celda 36 · radius-md · hoy: borde border/strong · elegida: primary/solid
 *   + on-solid · en el rango: primary/subtle + primary/text · hover bg/subtle
 *   fuera de mes: text/subtle · deshabilitada: text/disabled (sigue siendo
 *   enfocable con flechas, como pide APG, pero no se puede elegir)
 * Semana empieza en lunes; nombres de mes y día en es-AR.
 */
export interface CalendarRange {
  from: Date | null;
  to: Date | null;
}

interface CommonProps {
  min?: Date;
  max?: Date;
  /** Devuelve true para deshabilitar una fecha (feriados, fines de semana) */
  isDateDisabled?: (date: Date) => boolean;
  /** Mes mostrado al abrir. Por defecto el de la fecha elegida, o hoy */
  defaultMonth?: Date;
  locale?: string;
  className?: string;
  /** Nombre accesible de la grilla cuando hay varios calendarios */
  "aria-label"?: string;
  /** Al montar, enfoca el día elegido (o hoy). Para cuando abre en un popover */
  autoFocus?: boolean;
}

interface SingleProps extends CommonProps {
  mode?: "single";
  value?: Date | null;
  onChange?: (date: Date | null) => void;
}

interface RangeProps extends CommonProps {
  mode: "range";
  value?: CalendarRange;
  onChange?: (range: CalendarRange) => void;
}

export type CalendarProps = SingleProps | RangeProps;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const isSameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const next = new Date(d.getFullYear(), d.getMonth() + n, 1);
  return new Date(next.getFullYear(), next.getMonth(), Math.min(d.getDate(), new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate()));
};

/** 6 semanas × 7 días a partir del lunes anterior al 1.º del mes */
function monthGrid(month: Date) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // lunes = 0
  const start = addDays(first, -offset);
  return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)));
}

export function Calendar(props: CalendarProps) {
  const { min, max, isDateDisabled, defaultMonth, locale = "es-AR", className = "", autoFocus } = props;
  const range = props.mode === "range";
  const selected: Date | null = range ? null : (props.value ?? null);
  const selRange: CalendarRange = range ? (props.value ?? { from: null, to: null }) : { from: null, to: null };
  const today = startOfDay(new Date());

  const [month, setMonth] = useState(() => startOfDay(defaultMonth ?? selected ?? selRange.from ?? today));
  const [focused, setFocused] = useState<Date>(() => startOfDay(selected ?? selRange.from ?? defaultMonth ?? today));
  const [hovered, setHovered] = useState<Date | null>(null);
  const pendingFocus = useRef(false); // flechas: enfocar la celda nueva tras el render
  const gridRef = useRef<HTMLTableElement>(null);
  const captionId = useId();

  const monthName = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month);
  const weekdays = monthGrid(month)[0].map((d) => new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d).replace(".", ""));
  const fullDate = (d: Date) => new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);

  const disabled = (d: Date) => (min && d < startOfDay(min)) || (max && d > startOfDay(max)) || Boolean(isDateDisabled?.(d));

  useEffect(() => {
    if (autoFocus) gridRef.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al montar
  }, []);

  // Tras mover el foco con teclado, enfocar la celda nueva (puede estar en otro mes)
  useEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [focused, month]);

  const moveFocus = (d: Date) => {
    setFocused(d);
    if (d.getMonth() !== month.getMonth() || d.getFullYear() !== month.getFullYear()) setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
    pendingFocus.current = true;
  };

  const pick = (d: Date) => {
    if (disabled(d)) return;
    if (!range) {
      (props as SingleProps).onChange?.(isSameDay(d, selected) ? null : d);
      return;
    }
    const { from, to } = selRange;
    if (!from || (from && to)) (props as RangeProps).onChange?.({ from: d, to: null });
    else (props as RangeProps).onChange?.(d < from ? { from: d, to: from } : { from, to: d });
  };

  const onKeyDown = (e: KeyboardEvent, d: Date) => {
    const map: Record<string, () => Date> = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      Home: () => addDays(d, -((d.getDay() + 6) % 7)),
      End: () => addDays(d, 6 - ((d.getDay() + 6) % 7)),
      PageUp: () => addMonths(d, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(d, e.shiftKey ? 12 : 1),
    };
    if (map[e.key]) {
      e.preventDefault();
      moveFocus(map[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(d);
    }
  };

  // Rango en curso: el extremo abierto sigue al mouse
  const previewTo = range && selRange.from && !selRange.to ? hovered : null;
  const inRange = (d: Date) => {
    const from = selRange.from;
    const to = selRange.to ?? previewTo;
    if (!from || !to) return false;
    const [a, b] = from < to ? [from, to] : [to, from];
    return d > a && d < b;
  };
  const isEdge = (d: Date) => isSameDay(d, selRange.from) || isSameDay(d, selRange.to) || (previewTo ? isSameDay(d, previewTo) : false);

  const navBtn =
    "flex size-8 items-center justify-center rounded-md text-icon-muted transition-colors hover:bg-bg-subtle hover:text-icon focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none [&_svg]:size-4";

  return (
    <div className={`inline-flex w-72 flex-col gap-2 select-none ${className}`.trim()} onMouseLeave={() => setHovered(null)}>
      <div className="flex items-center justify-between px-1">
        <button type="button" aria-label="Mes anterior" onClick={() => setMonth(addMonths(month, -1))} className={navBtn}>
          <ChevronDown className="rotate-90" />
        </button>
        <span id={captionId} aria-live="polite" className="text-sm font-medium text-fg capitalize">
          {monthName}
        </span>
        <button type="button" aria-label="Mes siguiente" onClick={() => setMonth(addMonths(month, 1))} className={navBtn}>
          <ChevronDown className="-rotate-90" />
        </button>
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={props["aria-label"] ? undefined : captionId} aria-label={props["aria-label"]} className="w-full border-separate border-spacing-0">
        <thead>
          <tr>
            {weekdays.map((w, i) => (
              <th key={i} scope="col" abbr={w} className="pb-1 text-center text-xs font-medium text-fg-subtle capitalize">
                {w}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthGrid(month).map((week, wi) => (
            <tr key={wi}>
              {week.map((d) => {
                const outside = d.getMonth() !== month.getMonth();
                const off = disabled(d);
                const isSel = range ? isEdge(d) : isSameDay(d, selected);
                const mid = range && inRange(d);
                const isFocus = isSameDay(d, focused);
                return (
                  <td key={d.getTime()} role="gridcell" aria-selected={isSel || undefined} className={`p-0 ${mid ? "bg-primary-subtle first:rounded-l-md last:rounded-r-md" : ""}`}>
                    <button
                      type="button"
                      tabIndex={isFocus ? 0 : -1}
                      aria-disabled={off || undefined}
                      aria-label={fullDate(d)}
                      aria-current={isSameDay(d, today) ? "date" : undefined}
                      data-outside={outside || undefined}
                      onClick={() => pick(d)}
                      onKeyDown={(e) => onKeyDown(e, d)}
                      onFocus={() => setFocused(d)}
                      onMouseEnter={() => range && setHovered(d)}
                      className={`flex size-9 w-full items-center justify-center rounded-md text-sm tabular-nums transition-colors focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:text-fg-disabled aria-disabled:hover:bg-transparent ${
                        isSel
                          ? "bg-primary font-medium text-primary-fg hover:bg-primary-hover"
                          : mid
                            ? "text-primary-text hover:bg-primary-subtle-hover"
                            : `hover:bg-bg-subtle ${outside ? "text-fg-subtle" : "text-fg"}`
                      } ${isSameDay(d, today) && !isSel ? "shadow-[inset_0_0_0_1px_var(--border-strong)]" : ""}`}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
