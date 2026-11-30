"use client";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardError } from "@/features/home/dashboard/states";
import ActionNote from "./components/action-note";
import ConfirmGuestAction from "./components/confirm-guest-action";
import GuestFilters from "./components/guest-filters";
import GuestTable from "./components/guest-table";
import GuestsHeader from "./components/guests-header";
import InviteEmpty from "./components/invite-empty";
import Pager from "./components/pager";
import WaitingSection from "./components/waiting-section";
import InviteSheet from "./invite-sheet";
import useGuests from "./use-guests";

const PAGER_NOUN = { all: "people", waiting: "waiting", invited: "invited", going: "going", cant_go: "people", declined: "declined", removed: "removed", blocked: "blocked" };

export default function GuestsTab({ eventId }: { eventId: string }) {
	const router = useRouter();
	const guests = useGuests(eventId);
	const { data, query, accessType } = guests;
	const ticketed = accessType === "ticket-based";

	if (!data) {
		if (query.isError) return <DashboardError onRetry={() => query.refetch()} isRetrying={query.isFetching} />;
		return (
			<div className="grid gap-4" aria-hidden="true">
				<Skeleton className="h-7 w-40" />
				<Skeleton className="h-64 w-full rounded-[14px]" />
			</div>
		);
	}

	const { counts } = data;
	const nobodyYet = counts.all + counts.waiting + counts.blocked === 0 && !guests.search;
	const openTickets = (email?: string) => router.push(`/events/${eventId}?tab=tickets${email ? `&holder=${encodeURIComponent(email)}` : ""}`);

	return (
		<div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
			<GuestsHeader summary={data.summary} ticketed={ticketed} nobodyYet={nobodyYet} onInvite={() => guests.setInviting(true)} onTickets={() => openTickets()} />
			<ActionNote text={guests.note} />

			{nobodyYet && !ticketed ? (
				<InviteEmpty onInvite={() => guests.setInviting(true)} />
			) : (
				<>
					{!ticketed && <WaitingSection waiting={data.waiting} count={counts.waiting} busy={guests.busy} onApprove={guests.approve} onDecline={guests.decline} />}
					<GuestFilters counts={counts} ticketed={ticketed} value={guests.filter} search={guests.search} onChange={guests.changeFilter} onSearch={guests.changeSearch} />
					<GuestTable
						guests={data.items}
						filter={guests.filter}
						search={guests.search}
						ticketed={ticketed}
						stale={query.isPlaceholderData}
						busy={guests.busy}
						onAsk={guests.setAsking}
						onInvite={guests.invite}
						onTickets={(guest) => openTickets(guest.email)}
					/>
					<Pager page={data.page} limit={data.limit} total={data.total} noun={PAGER_NOUN[guests.filter]} onPage={guests.setPage} />
				</>
			)}

			<InviteSheet
				open={guests.inviting}
				onClose={() => guests.setInviting(false)}
				eventId={eventId}
				eventTitle={guests.title}
				accessType={accessType}
				published={guests.published}
				onInvited={guests.refresh}
			/>
			<ConfirmGuestAction
				asking={guests.asking}
				title={guests.title}
				ticketed={ticketed}
				onClose={() => guests.setAsking(null)}
				onDone={(note) => {
					guests.setNote(note);
					guests.refresh();
				}}
			/>
		</div>
	);
}
