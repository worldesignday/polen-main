"use client";

import { useRef, useState } from "react";
import { Field } from "@base-ui/react/field";
import { Popover as Base } from "@base-ui/react/popover";
import { Calendar, isSameDay } from "./calendar";
import { FieldFrame, fieldShell, fieldSizes, type FieldShellProps, type FieldSize } from "./input";

/**
 * Date picker — componente NUEVO. Un campo de fecha: se puede escribir
 * (dd/mm/aaaa) o elegir en el Calendar que abre el botón del final.
 *   campo = Input · popover = el de Popover (bg/elevated, Elevation/lg, radius-lg)
 * Al elegir, el campo se completa, el popover cierra y el foco vuelve al
 * campo. Escribir una fecha válida la selecciona; inválida muestra error.
 */
export interface DatePickerProps extends FieldShellProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  min?: Date;
  max?: Date;
  isDateDisabled?: (date: Date) => boolean;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  "aria-label"?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");
export const formatDate = (d: Date | null | undefined) => (d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : "");
/** dd/mm/aaaa, con / - o . como separador. Devuelve null si no es una fecha real. */
export function parseDate(text: string): Date | null {
  const m = text.trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (!m) return null;
  const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return d.getFullYear() === Number(m[3]) && d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[1]) ? d : null;
}

const iconSize: Record<FieldSize, string> = { sm: "w-8", md: "w-10", lg: "w-12" };

export function DatePicker({ size = "md", label, hint, error, className, value, defaultValue = null, onChange, min, max, isDateDisabled, placeholder = "dd/mm/aaaa", required, disabled, name, ...props }: DatePickerProps) {
  const controlled = value !== undefined;
  const [internal, setInternal] = useState<Date | null>(defaultValue);
  const date = controlled ? value : internal;
  const [text, setText] = useState(formatDate(date));
  const [open, setOpen] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const s = fieldSizes[size];

  const commit = (d: Date | null) => {
    if (!controlled) setInternal(d);
    onChange?.(d);
    setText(formatDate(d));
    setParseError(null);
  };
  const onBlur = () => {
    if (text.trim() === "") {
      if (date) commit(null);
      return;
    }
    const parsed = parseDate(text);
    if (!parsed) return setParseError("Escribí la fecha como dd/mm/aaaa.");
    if (!isSameDay(parsed, date)) commit(parsed);
    else setParseError(null);
  };

  return (
    <FieldFrame label={label} hint={hint} error={error ?? parseError} required={required} disabled={disabled} className={className}>
      <Base.Root open={open} onOpenChange={setOpen}>
        <div className={`${fieldShell} ${s.icon} overflow-hidden px-0 ${size === "sm" ? "h-8" : size === "md" ? "h-10" : "h-12"} has-data-disabled:bg-bg-subtle`}>
          <Field.Control
            ref={inputRef}
            name={name}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            aria-label={label ? undefined : props["aria-label"]}
            placeholder={placeholder}
            value={text}
            required={required}
            disabled={disabled}
            onChange={(e) => {
              setText(e.target.value);
              setParseError(null);
            }}
            onBlur={onBlur}
            onKeyDown={(e) => {
              if (e.key === "Enter") onBlur();
              if (e.key === "ArrowDown" && e.altKey) setOpen(true);
            }}
            className={`${s.text} h-full min-w-0 flex-1 bg-transparent ${size === "sm" ? "px-3" : size === "md" ? "px-3.5" : "px-4"} outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed disabled:text-fg-disabled`}
          />
          <Base.Trigger
            aria-label={date ? `Elegir fecha, actual ${formatDate(date)}` : "Elegir fecha"}
            disabled={disabled}
            className={`flex h-full shrink-0 items-center justify-center border-l border-border text-icon-muted transition-colors hover:bg-bg-subtle hover:text-icon focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled ${iconSize[size]} [&_svg]:size-4`}
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.667" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M17.5 8.333h-15M13.333 1.667V5M6.667 1.667V5M6.5 18.333h7c1.4 0 2.1 0 2.635-.272a2.5 2.5 0 0 0 1.093-1.093c.272-.535.272-1.235.272-2.635v-7c0-1.4 0-2.1-.272-2.635a2.5 2.5 0 0 0-1.093-1.093C15.6 3.333 14.9 3.333 13.5 3.333h-7c-1.4 0-2.1 0-2.635.272a2.5 2.5 0 0 0-1.093 1.093C2.5 5.233 2.5 5.933 2.5 7.333v7c0 1.4 0 2.1.272 2.635a2.5 2.5 0 0 0 1.093 1.093c.535.272 1.235.272 2.635.272Z" />
            </svg>
          </Base.Trigger>
        </div>
        <Base.Portal>
          <Base.Positioner side="bottom" align="start" sideOffset={6} className="z-50">
            <Base.Popup
              aria-label="Elegir fecha"
              initialFocus={false}
              finalFocus={inputRef}
              className="origin-(--transform-origin) rounded-lg border border-border bg-bg-elevated p-3 shadow-lg outline-none transition-[opacity,scale] duration-(--ds-duration-fast) ease-enter data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none"
            >
              <Calendar
                autoFocus
                value={date}
                min={min}
                max={max}
                isDateDisabled={isDateDisabled}
                onChange={(d) => {
                  commit(d);
                  if (d) setOpen(false);
                }}
              />
            </Base.Popup>
          </Base.Positioner>
        </Base.Portal>
      </Base.Root>
    </FieldFrame>
  );
}
