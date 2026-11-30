import { EventAccessType } from "./event-summary.types";

// Shape of GET /v1/events/:id/guests. Instants are RFC3339.

export type GuestFilter = "all" | "waiting" | "invited" | "going" | "cant_go" | "declined" | "removed" | "blocked";
/** Where someone stands: asked to join, invited (no reply yet), going, can't go, refused by the host, or removed by the host. */
export type GuestStatus = "asked" | "invited" | "going" | "cant_go" | "refused" | "removed";

export type Guest = {
	/** participant id */
	id: string;
	user_id: string;
	name: string;
	username: string | null;
	email: string;
	avatar_url: string | null;
	/** we made their account from an invite and they haven't set it up in the app yet; their name and username are placeholders */
	account_waiting: boolean;
	status: GuestStatus;
	is_blocked: boolean;
	/** when they reached their current status: first paid ticket, saying yes, the invite or the block */
	since: string;
	/** when they first asked or were added */
	asked: string;
	/** paid tickets grouped by type, on ticket events */
	tickets: { name: string; count: number }[];
};

/** The line above the list. `invited` is everyone the host invited, whatever they replied. */
export type GuestSummary = { invited: number; going: number; cant_go: number; no_reply: number };

export type GuestsPage = {
	access_type: EventAccessType;
	is_private: boolean;
	counts: Record<GuestFilter, number>;
	summary: GuestSummary;
	/** everyone waiting for an answer, oldest first */
	waiting: Guest[];
	items: Guest[];
	page: number;
	limit: number;
	total: number;
};

/** Someone found by email or username, ready to invite. `isNew` is an email nobody on Blue Space uses yet: their id is `new:<email>`. */
export type Invitee = { id: string; name: string; username?: string; email?: string; avatar_url?: string; isNew?: boolean };
