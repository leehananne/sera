// Rail: Design record and Game pack tabs (PRIZM Tabs). Collapses to a tab on wide-canvas screens.
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/components/ui/text";
import { describeOpenItem, STAGE_LABELS } from "@/model/labels";
import type { RailTab } from "@/model/nav";
import type { Game, PackNumber } from "@/model/types";
import type { OpenItem } from "@/rules/open-items";
import { useUi } from "@/store/ui";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { StatusChip } from "./status-chip";

/** Pack items follow the Trial 1 numbering (spec §3). */
const PACK_TITLES: Record<PackNumber, string> = {
  "01": "Facilitator guide",
  "02": "Briefing deck",
  "03": "Player and role briefs",
  "04": "Opening situation and scenario aids",
  "05": "Decision forms",
  "06": "Observation sheet and state tracker",
  "07": "Round updates and consequence aids",
  "08": "Debrief guide",
};

export function Rail({ game, open: openItems }: { game: Game; open: OpenItem[] }) {
  const { railOpen, railTab, setRail, setRailTab } = useUi();

  if (!railOpen) {
    return (
      <aside className="flex w-12 flex-col items-center gap-2 border-l border-border bg-surface py-3">
        <Button variant="ghost" size="icon" aria-label="Show design record and game pack" onClick={() => setRail(true)}>
          <PanelRightOpen className="h-4 w-4" />
        </Button>
        {openItems.length > 0 && <Badge variant="warning">{openItems.length}</Badge>}
      </aside>
    );
  }

  const byStage = Object.entries(STAGE_LABELS)
    .map(([stage, label]) => ({ stage, label, items: openItems.filter((i) => i.stage === stage) }))
    .filter((g) => g.items.length);

  return (
    <aside aria-label="Design record and game pack" className="flex w-96 shrink-0 flex-col border-l border-border bg-surface">
      <Tabs value={railTab} onValueChange={(v) => setRailTab(v as RailTab)} className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <TabsList className="flex-1">
            <TabsTrigger value="record" className="flex-1">
              Design record
            </TabsTrigger>
            <TabsTrigger value="pack" className="flex-1">
              Game pack
            </TabsTrigger>
          </TabsList>
          <Button variant="ghost" size="icon" aria-label="Hide panel" onClick={() => setRail(false)}>
            <PanelRightClose className="h-4 w-4" />
          </Button>
        </div>

        <TabsContent value="record" className="mt-0 min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <Text size="sm" weight="semibold">
            Open items
          </Text>
          <Text size="xs" variant="muted" className="mb-4">
            Proposed and unresolved answers carry forward. None of these block Continue.
          </Text>
          {byStage.length === 0 ? (
            <Text size="sm" variant="muted">
              No open items.
            </Text>
          ) : (
            <div className="flex flex-col gap-5">
              {byStage.map((g) => (
                <section key={g.stage}>
                  <Text size="xs" variant="subtle" weight="medium" className="mb-2 uppercase tracking-wide">
                    {g.label}
                  </Text>
                  <ul className="flex flex-col gap-2">
                    {g.items.map((item) => (
                      <li key={item.path} className="flex items-start justify-between gap-3">
                        <Text as="span" size="sm" className="min-w-0">
                          {describeOpenItem(game, item)}
                        </Text>
                        <StatusChip status={item.status} className="shrink-0" />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="pack" className="mt-0 min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <ol className="flex flex-col gap-2">
            {(Object.keys(PACK_TITLES) as PackNumber[]).map((n) => {
              const item = game.pack.find((p) => p.number === n);
              return (
                <li key={n} className="flex items-start gap-3 rounded-md border border-border px-3 py-2">
                  <Text as="span" size="sm" variant="subtle" className="font-mono">
                    {n}
                  </Text>
                  <Text as="span" size="sm" className="min-w-0 flex-1">
                    {PACK_TITLES[n]}
                  </Text>
                  {item ? (
                    <Badge variant={item.status === "ready" ? "success" : item.status === "thin" ? "warning" : "danger"}>
                      {item.status === "ready" ? "Ready" : item.status === "thin" ? "Thin" : "Needs a decision"}
                    </Badge>
                  ) : (
                    <Badge variant="outline">Not built yet</Badge>
                  )}
                </li>
              );
            })}
          </ol>
        </TabsContent>
      </Tabs>
    </aside>
  );
}
