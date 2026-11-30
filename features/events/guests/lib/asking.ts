import { Guest } from "@/types/guests.types";

/** A guest action that asks first. */
export type Asking = { kind: "block" | "unblock" | "withdraw" | "remove"; guest: Guest } | null;
