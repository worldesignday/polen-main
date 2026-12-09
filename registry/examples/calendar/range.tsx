"use client";

import { useState } from "react";
import { Calendar, type CalendarRange } from "@/registry/ds/calendar";
import { formatDate } from "@/registry/ds/date-picker";

export default function CalendarRangeExample() {
  const [range, setRange] = useState<CalendarRange>({ from: new Date(2026, 9, 6), to: new Date(2026, 9, 10) });
  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar mode="range" value={range} onChange={setRange} aria-label="Período de examen" />
      <p className="text-sm text-fg-muted" aria-live="polite">
        {range.from ? formatDate(range.from) : "—"} → {range.to ? formatDate(range.to) : "…"}
      </p>
    </div>
  );
}
