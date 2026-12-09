import { Button } from "@/registry/ds/button";
import { Tooltip, TooltipProvider } from "@/registry/ds/tooltip";

export default function TooltipSides() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side} side={side} content={`side="${side}"`}>
            <Button variant="stroke" size="sm">{side}</Button>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
