"use client";

import { useId, useRef, useState, type DragEvent, type ReactNode } from "react";
import { Close } from "./icons";
import { FieldFrame, type FieldShellProps } from "./input";

/**
 * File upload — componente NUEVO. Zona para arrastrar o elegir archivos, con
 * la lista de lo elegido. El input nativo hace el trabajo (teclado, lector de
 * pantalla, picker del sistema); la zona solo lo viste.
 *   zona: borde punteado border/default → hover/drag primary/accent + primary/faint
 *   radius-xl · padding 24 · texto text/muted · icono primary/accent
 *   archivo: fila bg/subtle · radius-md · nombre Text sm · tamaño text/subtle
 */
export interface FileUploadProps extends FieldShellProps {
  /** Tipos aceptados, como en <input accept> */
  accept?: string;
  multiple?: boolean;
  /** Tamaño máximo por archivo, en bytes. Los que lo superan se rechazan con mensaje */
  maxSize?: number;
  value?: File[];
  onChange?: (files: File[]) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Texto principal de la zona */
  children?: ReactNode;
}

const fmtSize = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : b >= 1024 ? `${Math.round(b / 1024)} KB` : `${b} B`);

export function FileUpload({ size = "md", label, hint, error, className, accept, multiple, maxSize, value, onChange, disabled, required, name, children }: FileUploadProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [internal, setInternal] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState<string | null>(null);
  const files = value ?? internal;

  const update = (next: File[]) => {
    setInternal(next);
    onChange?.(next);
  };
  const add = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const tooBig = maxSize ? incoming.filter((f) => f.size > maxSize) : [];
    setRejected(tooBig.length ? `${tooBig.map((f) => f.name).join(", ")}: supera los ${fmtSize(maxSize!)}.` : null);
    const ok = incoming.filter((f) => !tooBig.includes(f));
    update(multiple ? [...files, ...ok] : ok.slice(0, 1));
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (!disabled) add(e.dataTransfer.files);
  };

  return (
    <FieldFrame label={label} hint={hint} error={error ?? rejected} required={required} disabled={disabled} className={className}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        data-dragging={dragging || undefined}
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center transition-colors ${size === "sm" ? "px-4 py-5" : "px-6 py-8"} ${
          disabled ? "cursor-not-allowed border-border-subtle bg-bg-subtle text-fg-disabled" : "border-border bg-bg-elevated hover:border-primary-accent hover:bg-primary-faint data-dragging:border-primary-accent data-dragging:bg-primary-faint"
        } has-[:focus-visible]:shadow-[0_0_0_2px_var(--focus-ring)]`}
      >
        <span aria-hidden className={`flex size-10 items-center justify-center rounded-full ${disabled ? "bg-surface text-fg-disabled" : "bg-primary-subtle text-primary-accent"} [&_svg]:size-5`}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.667" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.667 13.333 10 10m0 0 3.333 3.333M10 10v7.5m6.667-3.548a4.583 4.583 0 0 0-2.917-8.12 6.667 6.667 0 0 0-12.5 2.5 4.167 4.167 0 0 0 1.667 7.97" />
          </svg>
        </span>
        <p className="text-sm text-fg-muted">
          <label htmlFor={id} className={`font-medium underline-offset-4 ${disabled ? "" : "cursor-pointer text-primary-accent hover:underline"}`}>
            Elegí {multiple ? "archivos" : "un archivo"}
          </label>{" "}
          {children ?? "o arrastralo acá"}
        </p>
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          required={required && files.length === 0}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
          className="sr-only"
        />
      </div>
      {files.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-md bg-bg-subtle px-3 py-2 text-sm">
              <span className="min-w-0 flex-1 truncate text-fg">{f.name}</span>
              <span className="shrink-0 text-xs text-fg-subtle">{fmtSize(f.size)}</span>
              <button
                type="button"
                aria-label={`Quitar ${f.name}`}
                disabled={disabled}
                onClick={() => update(files.filter((_, j) => j !== i))}
                className="flex size-6 shrink-0 items-center justify-center rounded-sm text-icon-subtle hover:bg-surface-hover hover:text-icon focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none [&_svg]:size-4"
              >
                <Close />
              </button>
            </li>
          ))}
        </ul>
      )}
    </FieldFrame>
  );
}
