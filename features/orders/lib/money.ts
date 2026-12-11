import { nairaFromKoboExact } from "@/features/events/manage-event/tabs/tickets/format";

export const naira = (kobo: number) => nairaFromKoboExact(Math.abs(kobo));

/** "−₦3,350" */
export const minus = (kobo: number) => `−${naira(kobo)}`;

/** What a row or line costs, or "Free". */
export const amountOrFree = (kobo: number) => (kobo > 0 ? naira(kobo) : "Free");

export const firstName = (name: string) => name.trim().split(/\s+/)[0] || name;
