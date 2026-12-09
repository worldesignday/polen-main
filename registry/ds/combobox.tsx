"use client";

import { Combobox as Base } from "@base-ui/react/combobox";
import { Check, ChevronDown, Close } from "./icons";
import { FieldFrame, fieldShell, fieldSizes, type FieldShellProps, type FieldSize } from "./input";

/**
 * Combobox — componente NUEVO. Un Select con buscador: se escribe para
 * filtrar y se elige de la lista. Para listas largas (> 15 opciones) o cuando
 * la persona ya sabe qué busca. Con `multiple`, los elegidos quedan como chips
 * dentro del campo.
 *   campo = Input (mismos tokens y altos) · menú = el de Select
 *   chip 24 · bg/surface · radius-full · ✕ icon/subtle
 * Filtro, teclado, typeahead, chips con Backspace, portal: Base UI Combobox.
 */
export interface ComboboxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface CommonProps extends FieldShellProps {
  options: ComboboxOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  "aria-label"?: string;
  /** Texto cuando no hay coincidencias */
  emptyText?: string;
}

interface SingleProps extends CommonProps {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

interface MultipleProps extends CommonProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type ComboboxProps = SingleProps | MultipleProps;

const itemSize: Record<FieldSize, string> = {
  sm: "min-h-8 px-2 text-sm",
  md: "min-h-9 px-2.5 text-sm",
  lg: "min-h-9 px-2.5 text-md",
};

export function Combobox(props: ComboboxProps) {
  const { size = "md", label, hint, error, className, options, placeholder = "Buscar…", required, disabled, name, multiple, emptyText = "Sin resultados" } = props;
  const s = fieldSizes[size];
  const byValue = (v: string) => options.find((o) => o.value === v);
  const toItems = (v: unknown) => (Array.isArray(v) ? v.map(byValue).filter(Boolean) : typeof v === "string" ? byValue(v) ?? null : null);
  const fromItems = (v: unknown) => (Array.isArray(v) ? v.map((o) => (o as ComboboxOption).value) : v ? (v as ComboboxOption).value : null);

  return (
    <FieldFrame label={label} hint={hint} error={error} required={required} disabled={disabled} className={className}>
      <Base.Root
        items={options}
        multiple={multiple}
        value={props.value === undefined ? undefined : (toItems(props.value) as never)}
        defaultValue={props.defaultValue === undefined ? undefined : (toItems(props.defaultValue) as never)}
        onValueChange={(v: unknown) => (props.onValueChange as ((x: unknown) => void) | undefined)?.(fromItems(v))}
        itemToStringLabel={(o: ComboboxOption) => o.label}
        isItemEqualToValue={(a: ComboboxOption, b: ComboboxOption) => a.value === b.value}
        name={name}
        required={required}
        disabled={disabled}
      >
        <Base.InputGroup className={`${fieldShell} ${s.text} ${s.icon} ${multiple ? "min-h-10 flex-wrap py-1.5" : s.box} data-disabled:cursor-not-allowed data-disabled:bg-bg-subtle data-disabled:text-fg-disabled data-disabled:shadow-none`}>
          {multiple ? (
            <Base.Value>
              {(value: ComboboxOption[]) => (
                <Base.Chips aria-label={value.length ? "Seleccionados" : undefined} className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 px-3">
                  {value.map((o) => (
                    <Base.Chip
                      key={o.value}
                      aria-label={o.label}
                      className="flex h-6 cursor-default items-center gap-1 rounded-full bg-surface pr-1 pl-2.5 text-xs font-medium text-fg outline-none select-none data-highlighted:bg-surface-hover"
                    >
                      {o.label}
                      <Base.ChipRemove aria-label={`Quitar ${o.label}`} className="flex size-4 items-center justify-center rounded-full text-icon-subtle hover:bg-surface-hover hover:text-icon [&_svg]:size-3">
                        <Close />
                      </Base.ChipRemove>
                    </Base.Chip>
                  ))}
                  <Base.Input
                    aria-label={props["aria-label"]}
                    placeholder={value.length ? "" : placeholder}
                    className="h-6 min-w-24 flex-1 bg-transparent outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed"
                  />
                </Base.Chips>
              )}
            </Base.Value>
          ) : (
            <Base.Input aria-label={props["aria-label"]} placeholder={placeholder} className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed" />
          )}
          <div className="flex shrink-0 items-center self-center pr-0.5">
            {!multiple && (
              <Base.Clear aria-label="Borrar selección" className="flex size-6 items-center justify-center rounded-sm text-icon-subtle hover:text-icon data-disabled:hidden [&_svg]:size-4">
                <Close />
              </Base.Clear>
            )}
            <Base.Trigger aria-label="Abrir opciones" className="flex size-6 items-center justify-center rounded-sm text-icon-subtle hover:text-icon data-popup-open:rotate-180 [&_svg]:size-4">
              <ChevronDown />
            </Base.Trigger>
          </div>
        </Base.InputGroup>
        <Base.Portal>
          <Base.Positioner sideOffset={4} className="z-50 outline-none">
            <Base.Popup className="max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-md border border-border bg-bg-elevated p-1 shadow-lg outline-none transition-[opacity,scale] duration-(--ds-duration-instant) ease-enter data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none">
              <Base.Empty className="px-2.5 py-3 text-sm text-fg-muted empty:hidden">{emptyText}</Base.Empty>
              <Base.List className="max-h-72 overflow-y-auto overscroll-contain outline-none data-empty:hidden">
                {(o: ComboboxOption) => (
                  <Base.Item
                    key={o.value}
                    value={o}
                    disabled={o.disabled}
                    className={`flex cursor-default items-center gap-2 rounded-sm py-1.5 text-fg outline-none select-none data-highlighted:bg-surface data-disabled:text-fg-disabled ${itemSize[size]}`}
                  >
                    {multiple && (
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-xs border border-border bg-bg-elevated text-primary-fg in-data-selected:border-transparent in-data-selected:bg-primary [&_svg]:size-3">
                        <Base.ItemIndicator className="flex">
                          <Check />
                        </Base.ItemIndicator>
                      </span>
                    )}
                    <span className="min-w-0 flex-1 truncate">{o.label}</span>
                    {!multiple && (
                      <Base.ItemIndicator className="flex shrink-0 text-primary-accent [&_svg]:size-4">
                        <Check />
                      </Base.ItemIndicator>
                    )}
                  </Base.Item>
                )}
              </Base.List>
            </Base.Popup>
          </Base.Positioner>
        </Base.Portal>
      </Base.Root>
    </FieldFrame>
  );
}
