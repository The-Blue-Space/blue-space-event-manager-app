import { Guest } from "@/types/guests.types";
import { when } from "./when";

export type Tone = "success" | "neutral" | "warning" | "error";

/** What a guest's row says about them, and the line under it. */
export function describe(guest: Guest): { label: string; tone: Tone; dated: string } {
	if (guest.is_blocked) return { label: "Blocked", tone: "error", dated: `Blocked ${when(guest.since)}` };
	if (guest.tickets.length) return { label: "Going", tone: "success", dated: `Bought a ticket ${when(guest.since)}` };
	switch (guest.status) {
		case "going":
			return { label: "Going", tone: "success", dated: `Said yes ${when(guest.since)}` };
		case "invited":
			return { label: "Invited", tone: "neutral", dated: `Invited ${when(guest.since)} · no reply yet` };
		case "cant_go":
			return { label: "Can’t go", tone: "neutral", dated: `Said no ${when(guest.since)} · can change it until the start` };
		case "refused":
			return { label: "Declined", tone: "error", dated: `Declined ${when(guest.since)}` };
		case "removed":
			return { label: "Removed", tone: "neutral", dated: `Removed by you ${when(guest.since)}` };
		default:
			return { label: "Waiting for you", tone: "warning", dated: `Asked ${when(guest.asked)}` };
	}
}

/** "Regular × 2, VIP" */
export const ticketSummary = (guest: Guest) => guest.tickets.map((ticket) => (ticket.count > 1 ? `${ticket.name} × ${ticket.count}` : ticket.name)).join(", ");
