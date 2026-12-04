import { cn } from "@/lib/utils";
import { PRESSURES } from "@/model/pressures";
import type { Pressure } from "@/model/types";

/** Legend key (SD-01). Decorative: the pressure name is always written beside it. */
export function PressureSwatch({ pressure, className }: { pressure: Pressure | "fixed"; className?: string }) {
  return <span aria-hidden className={cn("inline-block h-3 w-3 shrink-0 rounded-full border", PRESSURES[pressure].className, className)} />;
}
