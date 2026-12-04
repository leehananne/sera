// Header (spec v0.2 §2, Build boards): Sera · game name · save state, Undo, Guided · Direct,
// Open items, Game pack. Composed from PRIZM parts. The page heading below is the h1.
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { Game, GameMode } from "@/model/types";
import { useSera } from "@/store/store";
import { useUi } from "@/store/ui";
import { Undo2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { ModeSwitch } from "./mode-switch";

const time = (iso: string | null) =>
  iso ? new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : null;

interface HeaderProps {
  game: Game;
  openCount: number;
  view: GameMode;
  directAvailable: boolean;
  onModeChange: (mode: GameMode) => void;
}

export function Header({ game, openCount, view, directAvailable, onModeChange }: HeaderProps) {
  const undo = useSera((s) => (s.undo?.gameId === game.id ? s.undo : null));
  const undoLast = useSera((s) => s.undoLast);
  const lastSavedAt = useSera((s) => s.lastSavedAt);
  const openRail = useUi((s) => s.openRail);
  const navigate = useNavigate();
  const saved = time(lastSavedAt);

  return (
    <header className="flex h-16 items-center gap-4 border-b border-border bg-surface px-8">
      <Link
        to="/games"
        className="rounded-sm text-lg font-semibold text-fg focus-visible:outline-2 focus-visible:outline-accent"
      >
        Sera<span className="sr-only">: all games</span>
      </Link>
      <Text as="span" size="sm" variant="muted" className="min-w-0 flex-1 truncate" aria-live="polite">
        {game.name.value || "New game"} · Draft · {saved ? `Saved ${saved}` : "Saved"}
      </Text>
      {undo && (
        <Button variant="ghost" size="sm" onClick={undoLast} aria-label={`Undo: ${undo.label}`}>
          <Undo2 className="h-4 w-4" />
          Undo
        </Button>
      )}
      <ModeSwitch value={view} directAvailable={directAvailable} onChange={onModeChange} />
      {/* Flow board: Open items links to Review. */}
      <Button variant="outline" onClick={() => navigate(`/g/${game.id}/review`)}>
        Open items
        <Badge variant={openCount ? "warning" : "subtle"}>{openCount}</Badge>
      </Button>
      <Button variant="outline" onClick={() => openRail("pack")}>
        Game pack
      </Button>
    </header>
  );
}
