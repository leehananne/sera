// FooterNav: Back, Continue, and the reason when Continue is blocked.
// PRIZM Button (lg = 44px primary page action); blocked reason is PRIZM Alert variant="danger"
// ("Errors, failures, blocked states" per llms/alert.md).
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { Blocker } from "@/rules/blockers";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface FooterNavProps {
  onBack?: () => void;
  backLabel?: string;
  onContinue?: () => void;
  continueLabel?: string;
  /** Proposed answers on this page that Continue will confirm. Shown so confirming is never silent. */
  confirmCount?: number;
  blockers: Blocker[];
}

export function FooterNav({
  onBack,
  backLabel = "Back",
  onContinue,
  continueLabel,
  confirmCount = 0,
  blockers,
}: FooterNavProps) {
  const blocked = blockers.length > 0;
  return (
    <footer className="flex items-center gap-4 border-t border-border bg-surface px-6 py-3">
      {onBack ? (
        <Button variant="outline" size="lg" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Button>
      ) : (
        <span />
      )}
      <div className="flex-1" />
      {blocked && (
        <Alert id="continue-blocked" variant="danger" className="w-auto">
          {blockers.map((b) => b.message).join(" ")}
        </Alert>
      )}
      {!blocked && onContinue && confirmCount > 0 && (
        <Text as="span" id="continue-confirms" size="sm" variant="muted">
          {`Continue confirms ${confirmCount} proposed ${confirmCount === 1 ? "answer" : "answers"} on this screen.`}
        </Text>
      )}
      {onContinue && continueLabel && (
        <Button
          size="lg"
          onClick={onContinue}
          disabled={blocked}
          aria-describedby={blocked ? "continue-blocked" : confirmCount > 0 ? "continue-confirms" : undefined}
        >
          {continueLabel}
          <ArrowRight className="h-4 w-4" />
        </Button>
      )}
    </footer>
  );
}
