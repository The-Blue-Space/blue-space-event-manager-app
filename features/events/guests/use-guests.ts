"use client";
import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useEvent } from "@/features/events/manage-event/context";
import ensureError from "@/lib/ensure-error";
import { approveGuest, declineGuest, getGuests, inviteAgain } from "@/services/guests";
import { EventAccessType } from "@/types/event-summary.types";
import { Guest, GuestFilter } from "@/types/guests.types";
import { Asking } from "./lib/asking";

const PAGE_SIZE = 20;

/** The Guests tab's state: one page of a filter, the line that says what just happened, and the guest actions. */
export default function useGuests(eventId: string) {
	const { event, published } = useEvent();
	const queryClient = useQueryClient();
	const [filter, setFilter] = React.useState<GuestFilter>("all");
	const [search, setSearch] = React.useState("");
	const [page, setPage] = React.useState(1);
	const [note, setNote] = React.useState("");
	const [inviting, setInviting] = React.useState(false);
	const [asking, setAsking] = React.useState<Asking>(null);
	const [busy, setBusy] = React.useState<string | null>(null);

	const query = useQuery({
		queryKey: ["guests", eventId, filter, search, page],
		queryFn: () => getGuests({ eventId, filter, search, page, limit: PAGE_SIZE }),
		placeholderData: (previous) => previous,
	});

	const refresh = React.useCallback(() => {
		for (const key of [["guests", eventId], ["event-summary", eventId], ["manager-events"]]) queryClient.invalidateQueries({ queryKey: key });
	}, [eventId, queryClient]);

	const changeFilter = (next: GuestFilter) => {
		setFilter(next);
		setPage(1);
	};
	const changeSearch = React.useCallback((next: string) => {
		setSearch(next);
		setPage(1);
	}, []);

	const accessType: EventAccessType = query.data?.access_type ?? (event?.access_type as EventAccessType) ?? "ticket-based";
	const emailed = (name: string) => (published ? `We emailed ${name}` : `We’ll email ${name} when you publish`);

	/** Runs one guest action, then says what happened in the line above the list. */
	const act = async (guest: Guest, action: () => Promise<unknown>, done: string) => {
		setBusy(guest.id);
		try {
			await action();
			setNote(done);
			refresh();
		} catch (error) {
			toast.error(ensureError(error).message || "That didn’t work. Try again.");
		} finally {
			setBusy(null);
		}
	};

	const approve = (guest: Guest) => act(guest, () => approveGuest(guest.id), `Approved. We emailed ${guest.name} their own code.`);
	const decline = (guest: Guest) => act(guest, () => declineGuest(guest.id), `Declined. We emailed ${guest.name} to let them know.`);
	const invite = (guest: Guest) => act(guest, () => inviteAgain(guest.id), `Invited again. ${emailed(guest.name)}.`);

	return {
		query,
		data: query.data,
		accessType,
		published,
		title: event?.title ?? "this event",
		filter,
		search,
		note,
		busy,
		inviting,
		asking,
		setNote,
		setPage,
		setInviting,
		setAsking,
		changeFilter,
		changeSearch,
		refresh,
		approve,
		decline,
		invite,
	};
}
