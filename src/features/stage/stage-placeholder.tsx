// Placeholder for screens not built yet. Replaced stage by stage in build order (spec §7).
import { EmptyState } from "@/components/ui/empty-state";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Construction } from "lucide-react";

export function StagePlaceholder({ stage, title, buildStep }: { stage: string; title: string; buildStep: number }) {
  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <Text size="sm" variant="muted">
        {stage}
      </Text>
      <Heading as="h2" size="2xl" className="mt-1">
        {title}
      </Heading>
      <EmptyState
        className="mt-10 rounded-lg border border-dashed border-border"
        icon={<Construction className="h-5 w-5" />}
        title="Screen not built yet"
        description={`Planned in build order step ${buildStep}.`}
      />
    </div>
  );
}
