import axios from "@/lib/axios";
import buildQueryString from "@/lib/build-query-string";
import { Guest, GuestFilter, GuestsPage, GuestStatus, Invitee } from "@/types/guests.types";

export type GuestsParams = { eventId: string; filter: GuestFilter; search?: string; page?: number; limit?: number };

type Page = { page: number; limit: number; total: number };

/** The event's guests for the host: counts, the summary line, who's waiting, and one page of a filter. */
export async function getGuests({ eventId, ...params }: GuestsParams): Promise<GuestsPage> {
	const query = buildQueryString({ ...params, search: params.search?.trim() || undefined });
	const response = await axios.get<{ data: Omit<GuestsPage, keyof Page>; page: Page }>(`/v1/events/${eventId}/guests?${query}`);
	const { data, page } = response.data;
	return { ...data, ...page, waiting: data.waiting.map(byEmailUntilSetUp), items: data.items.map(byEmailUntilSetUp) };
}

/** Until someone sets up the account we made for them, their name and username are placeholders: show their email. */
function byEmailUntilSetUp(guest: Guest): Guest {
	return guest.account_waiting ? { ...guest, name: guest.email, username: null } : guest;
}

/** Finds one person by their exact email, or username with or without the @. Resolves null when nobody has it. */
export async function findPerson(value: string): Promise<Invitee | null> {
	const trimmed = value.trim();
	const query = trimmed.includes("@") && !trimmed.startsWith("@") ? { email: trimmed.toLowerCase() } : { username: trimmed.replace(/^@/, "").toLowerCase() };
	try {
		const response = await axios.get<Invitee>(`/v1/users?${buildQueryString(query)}`);
		return response.data;
	} catch (error) {
		if ((error as { response?: { status?: number } }).response?.status === 404) return null;
		throw error;
	}
}

export type InviteResult = {
	user_id: string;
	email: string;
	error?: string;
	participant_id?: string;
	status?: GuestStatus;
	/** they were invited or going already; nothing changed */
	already_on_list?: boolean;
	/** we made a Blue Space account for this email just now */
	new_account?: boolean;
	/** they haven't set up the account we made for them yet */
	account_waiting?: boolean;
};

/** Someone on Blue Space by id, or anyone by email. */
export type InviteTarget = { id: string } | { email: string };

/** Invites everyone at once. Results come back in the same order as `people`. */
export async function invitePeople(eventId: string, people: InviteTarget[]): Promise<InviteResult[]> {
	const response = await axios.post<{ data: InviteResult[] }>(`/v1/events/${eventId}/guests/invite`, { people });
	return response.data.data ?? [];
}

export const approveGuest = (participantId: string) => axios.patch(`/v1/participants/${participantId}/approve`);
export const declineGuest = (participantId: string) => axios.patch(`/v1/participants/${participantId}/decline`);
export const removeGuest = (participantId: string) => axios.patch(`/v1/participants/${participantId}/remove`);
export const inviteAgain = (participantId: string) => axios.post(`/v1/participants/${participantId}/invite-again`);
export const blockGuest = (participantId: string) => axios.patch(`/v1/participants/${participantId}/block`);
export const unblockGuest = (participantId: string) => axios.patch(`/v1/participants/${participantId}/unblock`);
