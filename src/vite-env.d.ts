/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_AI_MODE?: "canned" | "model";
  readonly VITE_SEED?: "gulf" | "empty";
}
