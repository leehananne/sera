// AcceptToggle (spec v0.2 §2): neutral like Edit; selected shows "✓ Accepted" in the accent colour.
// Selecting again returns the item to Proposed. Nothing generated is accepted by default.
// PRIZM Button (outline, sm) with aria-pressed; the selected look is the only addition (SD-06).
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface AcceptToggleProps {
  accepted: boolean;
  onToggle: () => void;
  /** What is being accepted, for screen readers ("Accept: Round rhythm"). */
  itemLabel: string;
  disabled?: boolean;
}

export function AcceptToggle({ accepted, onToggle, itemLabel, disabled }: AcceptToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      aria-pressed={accepted}
      aria-label={`Accept: ${itemLabel}`}
      onClick={onToggle}
      disabled={disabled}
      className={cn(accepted && "border-accent bg-selected font-semibold text-accent hover:bg-selected")}
    >
      {accepted && <Check className="h-3.5 w-3.5" />}
      {accepted ? "Accepted" : "Accept"}
    </Button>
  );
}
