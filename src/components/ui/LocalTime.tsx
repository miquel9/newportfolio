"use client";

import { useEffect, useState } from "react";

/** Hora local de València, actualizada cada segundo. Vacía en el servidor para evitar desajustes. */
export function LocalTime({ className }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("es-ES", {
      timeZone: "Europe/Madrid",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className={`tabular-nums ${className ?? ""}`} suppressHydrationWarning>
      {now ?? "--:--:--"}
    </span>
  );
}
