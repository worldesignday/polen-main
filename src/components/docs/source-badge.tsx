import type { TokenSource } from "@/tokens";

const config: Record<TokenSource, { label: string; className: string }> = {
  figma: {
    label: "Oficial",
    className: "bg-primary-subtle text-primary-active",
  },
  interpolated: {
    label: "Interpolado",
    className: "border border-dashed border-border-strong text-fg-muted",
  },
  provisional: {
    label: "Provisional",
    className: "border border-dashed border-border-strong text-fg-muted",
  },
};

export function SourceBadge({ source }: { source: TokenSource }) {
  const { label, className } = config[source];
  return (
    <span
      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-medium leading-none ${className}`}
    >
      {label}
    </span>
  );
}
