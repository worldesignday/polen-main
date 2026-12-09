import { Skeleton } from "@/registry/ds/skeleton";
import { define, jsx } from "./types";

export default define({
  controls: {
    variant: { type: "select", options: ["text", "rect", "circle"], default: "text" },
    width: { type: "text", default: "240px", label: "Ancho" },
    height: { type: "text", default: "", label: "Alto" },
  },
  render: (v) => {
    const width = v.variant === "circle" ? v.height || v.width || "48px" : v.width || undefined;
    const height = v.variant === "circle" ? width : v.height || (v.variant === "rect" ? "120px" : undefined);
    return (
      <div className="flex w-72 justify-center">
        <Skeleton variant={v.variant as never} width={width} height={height} />
      </div>
    );
  },
  snippet: (v) => {
    const width = v.variant === "circle" ? v.height || v.width || "48px" : v.width || undefined;
    const height = v.variant === "circle" ? width : v.height || (v.variant === "rect" ? "120px" : undefined);
    return jsx("Skeleton", { variant: v.variant, width, height }, { variant: "text" });
  },
});
