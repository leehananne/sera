// StatusChip: PRIZM Badge with Sera's status → variant mapping (CLAUDE.md "Accent is for actions…").
// No styling of its own: variants only.
import { Badge } from "@/components/ui/badge";
import type { Status } from "@/model/types";

export type ChipStatus = Status | "needs-choice" | "sourced";

const MAP: Record<ChipStatus, { label: string; variant: "success" | "warning" | "danger" | "info" | "outline" }> = {
  empty: { label: "Not yet set", variant: "outline" },
  proposed: { label: "Proposed", variant: "warning" },
  confirmed: { label: "Confirmed", variant: "success" },
  unresolved: { label: "Unresolved", variant: "outline" },
  "needs-choice": { label: "Needs a choice", variant: "danger" },
  sourced: { label: "Sourced", variant: "info" },
};

export function StatusChip({ status, className }: { status: ChipStatus; className?: string }) {
  const { label, variant } = MAP[status];
  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  );
}
