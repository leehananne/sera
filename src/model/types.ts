// Sera data model. Source of truth: docs/sera-build-spec.md §3 (v0.2).
// Every answer is a Field<T>; list items carry the same status fields via Tracked.

export type Status = "empty" | "proposed" | "confirmed" | "unresolved";
export type Source = "user" | "ai" | "example" | "default" | "derived";
export type StageId = "frame" | "setup" | "scenario" | "roles" | "play" | "consequences" | "review";

export interface Field<T> {
  value: T;
  status: Status;
  source: Source;
  /** Shown with AI proposals and suggestions. */
  reason?: string;
  /** Set by the ripple check. */
  changedUpstream?: StageId;
  updatedAt: string;
}

export interface Tracked {
  id: string;
  status: Status;
  source: Source;
  changedUpstream?: StageId;
}

export interface Provenance {
  kind: "sourced" | "invented";
  citation?: string;
}

/** 'all', 'facilitators', or a group id. */
export type Audience = "all" | "facilitators" | (string & {});

export interface Game {
  id: string;
  version: number;
  updatedAt: string;
  name: Field<string>;
  /** Way of working, set on Start; switchable from the header. */
  mode: GameMode;
  source: GameSource;
  progress: { current: StageId; visited: StageId[] };
  frame: Frame;
  setup: Setup;
  scenario: Scenario;
  roles: Roles;
  play: Play;
  consequences: Consequences;
  review: Review;
  /** Derived, cached, rebuilt on change. */
  pack: PackItem[];
  /** Research analytics only; never shown to instructors. */
  log: LogEvent[];
}

export type GameMode = "guided" | "direct";
export type GameSource =
  | { kind: "blank" }
  | { kind: "document"; fileName: string }
  | { kind: "duplicate"; gameId: string };

export interface LogEvent {
  at: string;
  kind: string;
  path?: string;
  detail?: string;
}

// Stages 1–2
export type Objective = Tracked & { title: string; text: string; evidence: string; kept: boolean };
export interface Frame {
  trainingNeed: Field<string>;
  startingAreas: Field<string[]>;
  objectives: Objective[];
  /** Default 20 per kept objective (source 'derived'); instructor can set any value (source 'user'). */
  debriefMinutes: Field<number>;
}

// Stage 3
export type Delivery = "in-person" | "online" | "hybrid";
export interface Setup {
  profile: Field<string>;
  services: Field<string[]>;
  /** 'unresolved' = confirm before the session. */
  participantCount: Field<number>;
  sessionMinutes: Field<number>;
  facilitators: Field<number>;
  delivery: Field<Delivery>;
  constraints: Field<string>;
}

// Stage 4
export type Pressure =
  | "stakeholder"
  | "uncertain-information"
  | "limited-resources"
  | "competing-priorities"
  | "time";

export type Fact = Tracked & { text: string; provenance: Provenance };
export type Entity = Tracked & {
  name: string;
  short: string;
  affiliation: "friend" | "hostile" | "neutral" | "unknown";
  kind: "infantry" | "armour" | "mechanised" | "naval" | "actor";
  echelon?: string;
  x: number;
  y: number;
  confidence: "confirmed" | "reported";
  provenance: Provenance;
  visibleTo: Audience;
};
export type Decision = Tracked & { roundId: string; text: string; objectiveId?: string };
export type GameEvent = Tracked & {
  title: string;
  pressure: Pressure | "fixed";
  roundId: string | null;
  audience: Audience;
  provenance: Provenance;
  locked?: boolean;
  /** Id of the event this one follows. */
  after?: string;
  /** 'reported' = unconfirmed information (matrix warning when shared with everyone). Default confirmed. */
  confidence?: "confirmed" | "reported";
  entityId?: string;
};

export interface Scenario {
  kind: Field<"own" | "suggested" | "historical">;
  window?: Field<{ from: string; to: string }>;
  /** With @[entityId] mentions. */
  narrative: Field<string>;
  facts: Fact[];
  entities: Entity[];
  decisions: Decision[];
  pressures: Field<Pressure[]>;
  events: GameEvent[];
}

// Stage 5
export type Arrangement = "one" | "parallel" | "distinct" | "opposing";
export type Group = Tracked & { name: string; size: number; owns: string; chair?: boolean };
export type RoleLink = Tracked & {
  from: string;
  to: string;
  kind: "timing" | "authority" | "submission" | "information";
  value: string;
};
export type Relationship = Tracked & {
  a: string;
  b: string;
  value: "close" | "allied" | "neutral" | "unknown" | "adversary";
};
export interface Roles {
  arrangement: Field<Arrangement>;
  groups: Group[];
  /** Card id → group id or bin ('facilitators' | 'source' | 'unsorted'). */
  placements: Record<string, string>;
  links: RoleLink[];
  relationships: Relationship[];
}

// Stage 6
export type BlockKind = "brief" | "round" | "break" | "synthesis" | "debrief";
export interface Block {
  id: string;
  kind: BlockKind;
  label: string;
  minutes: Field<number>;
}
export interface RhythmPhase {
  phase: string;
  minutes: number;
}
/** One cell of the matrix lanes: what a group (or the facilitators) does in a block. */
export interface LaneCell {
  /** Group id, or 'facilitators'. */
  lane: string;
  blockId: string;
  text: string;
}
export interface Play {
  blocks: Block[];
  /** Matrix lanes, one row per group plus Facilitators. Proposed by Sera with the outline; read-only on Stage 6 in v1. */
  lanes: Field<LaneCell[]>;
  /** Every category can hold several values; shown as one tag per value. */
  details: {
    formats: Field<string[]>;
    submission: Field<string[]>;
    order: Field<string[]>;
    end: Field<string[]>;
    explain: Field<string[]>;
    rhythm: Field<RhythmPhase[]>;
  };
}

// Stage 7
export type Condition = Tracked & { name: string; levels: string[]; start: number; movedBy: string[] };
export type Branch = Tracked & {
  eventId: string;
  ifChoice: string;
  then: string;
  effect?: { conditionId: string; direction: "up" | "down" | "none" };
};
export interface Consequences {
  whoRules: Field<"facilitators-ai-optional" | "facilitators" | "rules">;
  method: Field<string>;
  uncertainty: Field<string>;
  conditions: Condition[];
  branches: Branch[];
  procedure: Field<{ who: string; step: string; detail: string }[]>;
}

// Stage 8
/** A debrief question per objective. Empty linkedEventIds = "Not linked to an event". */
export type TraceRow = Tracked & { objectiveId: string; question: string; linkedEventIds: string[] };
export type RehearsalPhase = "update" | "assess" | "submit" | "integrate" | "fixes";
export interface Review {
  beforeSession: { id: string; text: string; done: boolean; stage?: StageId }[];
  trace: TraceRow[];
  rehearsal?: {
    roundId: string;
    phase: RehearsalPhase;
    ruling?: "proposal" | "accept" | "room";
    findings: { id: string; text: string; phase: string; severity: "warning" | "error"; fixRoute?: string }[];
    /** None accepted by default. */
    fixes: { id: string; text: string; detail: string; items: string[]; accepted: boolean }[];
  };
}

export type PackNumber = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08";
export interface PackItem {
  number: PackNumber;
  title: string;
  audience: string;
  /** Field paths. */
  builtFrom: string[];
  status: "ready" | "thin" | "needs-decision";
  thin?: string;
  fixRoute?: string;
}
