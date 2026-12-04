import type { Field, Source, Status } from "./types";

export const now = () => new Date().toISOString();

/** A field with no answer yet. */
export function empty<T>(value: T): Field<T> {
  return { value, status: "empty", source: "default", updatedAt: now() };
}

/** A proposal from AI, an example or a default. Never confirmed. */
export function proposed<T>(value: T, source: Exclude<Source, "user">, reason?: string): Field<T> {
  return { value, status: "proposed", source, reason, updatedAt: now() };
}

/** Only an instructor action confirms. */
export function confirmed<T>(value: T): Field<T> {
  return { value, status: "confirmed", source: "user", updatedAt: now() };
}

/** Deliberate "decide later"; lands on the before-session list. */
export function unresolved<T>(value: T, reason?: string): Field<T> {
  return { value, status: "unresolved", source: "user", reason, updatedAt: now() };
}

/** Status counts as open (shown in the header count and in Review). */
export const isOpen = (status: Status) => status === "proposed" || status === "unresolved";
