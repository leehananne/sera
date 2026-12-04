// Header: game name, save state, open items count, Game pack button. Composed from PRIZM parts.
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type { Game } from "@/model/types";
import { useSera } from "@/store/store";
import { useUi } from "@/store/ui";
import { ArrowLeft, Package, Undo2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const time = (iso: string | null) =>
  iso ? new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : null;

export function Header({ game, openCount }: { game: Game; openCount: number }) {
  const undo = useSera((s) => (s.undo?.gameId === game.id ? s.undo : null));
  const undoLast = useSera((s) => s.undoLast);
  const lastSavedAt = useSera((s) => s.lastSavedAt);
  const openRail = useUi((s) => s.openRail);
  const navigate = useNavigate();
  const saved = time(lastSavedAt);

  return (
    <header className="flex h-14 items-center gap-4 border-b border-border bg-surface px-6">
      <Link
        to="/games"
        aria-label="All games"
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <ArrowLeft className="h-4 w-4" />
      </Link>
      <div className="min-w-0 flex-1">
        <Heading as="h1" size="md" className="truncate">
          {game.name.value || "Untitled game"}
        </Heading>
      </div>
      <Text as="span" size="sm" variant="muted" aria-live="polite">
        {saved ? `Saved ${saved}` : "Saved"}
      </Text>
      {undo && (
        <Button variant="ghost" size="sm" onClick={undoLast} aria-label={`Undo: ${undo.label}`}>
          <Undo2 className="h-4 w-4" />
          Undo
        </Button>
      )}
      {/* Flow board: Open items links to Review. */}
      <Button variant="ghost" onClick={() => navigate(`/g/${game.id}/review`)}>
        Open items
        <Badge variant={openCount ? "warning" : "subtle"}>{openCount}</Badge>
      </Button>
      <Button variant="outline" onClick={() => openRail("pack")}>
        <Package className="h-4 w-4" />
        Game pack
      </Button>
    </header>
  );
}
