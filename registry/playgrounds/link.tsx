import { Link } from "@/registry/ds/link";
import { define, jsx } from "./types";

export default define({
  controls: {
    variant: { type: "select", options: ["inline", "standalone", "neutral"], default: "inline" },
    label: { type: "text", default: "plan de estudios" },
    external: { type: "boolean", default: false, label: "Externo" },
  },
  render: (v) =>
    v.variant === "standalone" ? (
      <Link href="#" variant="standalone" external={v.external}>
        {v.label}
      </Link>
    ) : (
      <p className="max-w-md text-sm text-fg-muted">
        Revisá el{" "}
        <Link href="#" variant={v.variant as never} external={v.external}>
          {v.label}
        </Link>{" "}
        antes de inscribirte.
      </p>
    ),
  snippet: (v) => jsx("Link", { href: "#", variant: v.variant, external: v.external }, { variant: "inline" }, v.label),
});
