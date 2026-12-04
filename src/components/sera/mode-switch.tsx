// ModeSwitch (spec v0.2 §2): Guided · Direct in the header.
// PRIZM Tabs list used as-is (its list is the segmented control on the board). PRIZM Toggle Group
// would fit better but is planned, not built. Tabs without panels: the switch changes the view
// of the current stage, so there is no separate panel to label.
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { GameMode } from "@/model/types";

interface ModeSwitchProps {
  /** The way of working on screen. */
  value: GameMode;
  /** Direct is drawn for Stages 1–2 only. */
  directAvailable: boolean;
  onChange: (mode: GameMode) => void;
}

export function ModeSwitch({ value, directAvailable, onChange }: ModeSwitchProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as GameMode)}>
      <TabsList aria-label="Way of working">
        <TabsTrigger value="guided">Guided</TabsTrigger>
        <TabsTrigger
          value="direct"
          disabled={!directAvailable}
          title={directAvailable ? undefined : "Direct is available for the training need and objectives only"}
        >
          Direct
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
