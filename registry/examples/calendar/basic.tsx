"use client";

import { useState } from "react";
import { Calendar } from "@/registry/ds/calendar";

export default function CalendarBasic() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 9, 14));
  return <Calendar value={date} onChange={setDate} />;
}
