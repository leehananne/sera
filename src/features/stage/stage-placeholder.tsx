// Placeholder for screens not built yet. Replaced stage by stage in build order (spec §7).
import { EmptyState } from "@/components/ui/empty-state";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Construction } from "lucide-react";

// No stage label above the heading (v0.2): the stepper carries it. Each screen opens with its question.
export function StagePlaceholder({ title, lead, buildStep }: { title: string; lead?: string; buildStep: number }) {
  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <Heading as="h1" size="2xl">
        {title}
      </Heading>
      {lead && (
        <Text variant="muted" className="mt-2">
          {lead}
        </Text>
      )}
      <EmptyState
        className="mt-10 rounded-lg border border-dashed border-border"
        icon={<Construction className="h-5 w-5" />}
        title="Screen not built yet"
        description={`Planned in build order step ${buildStep}.`}
      />
    </div>
  );
}
