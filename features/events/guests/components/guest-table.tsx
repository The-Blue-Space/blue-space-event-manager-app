"use client";
import classNames from "classnames";
import { Guest, GuestFilter } from "@/types/guests.types";
import { Asking } from "../lib/asking";
import GuestRow from "./guest-row";

type GuestTableProps = {
	guests: Guest[];
	filter: GuestFilter;
	search: string;
	ticketed: boolean;
	stale: boolean;
	busy: string | null;
	onAsk: (asking: Asking) => void;
	onInvite: (guest: Guest) => void;
	onTickets: (guest: Guest) => void;
};

function emptyText(filter: GuestFilter, search: string, ticketed: boolean) {
	if (search) return `No one matches “${search}”.`;
	const text: Record<GuestFilter, string> = {
		all: ticketed ? "No one has bought a ticket yet." : "No one is on the list yet.",
		waiting: "No one is waiting.",
		invited: "Everyone you invited has replied.",
		going: "No one has said yes yet.",
		cant_go: "No one has said they can’t go.",
		declined: "No declined requests.",
		removed: "No one has been taken off the list.",
		blocked: "No one is blocked.",
	};
	return text[filter];
}

/** One page of the chosen part of the list. */
export default function GuestTable({ guests, filter, search, ticketed, stale, busy, onAsk, onInvite, onTickets }: GuestTableProps) {
	return (
		<div className={classNames("overflow-hidden rounded-[14px] border border-auth-line bg-white", stale && "opacity-60 transition-opacity")}>
			<table className="w-full border-collapse text-left">
				<thead className="hidden bg-auth-page text-[13px] font-semibold text-auth-muted sm:table-header-group">
					<tr>
						<th scope="col" className="px-4 py-3">Name</th>
						{ticketed && <th scope="col" className="px-4 py-3">Tickets</th>}
						<th scope="col" className="px-4 py-3">Status</th>
						{ticketed && <th scope="col" className="px-4 py-3">Since</th>}
						<th scope="col" className="w-0 px-4 py-3"><span className="sr-only">Actions</span></th>
					</tr>
				</thead>
				<tbody className="divide-y divide-auth-line">
					{guests.map((guest) => (
						<GuestRow key={guest.id} guest={guest} ticketed={ticketed} busy={busy === guest.id} onAsk={onAsk} onInvite={onInvite} onTickets={onTickets} />
					))}
				</tbody>
			</table>
			{guests.length === 0 && <p className="px-4 py-10 text-center text-[14px] text-auth-muted">{emptyText(filter, search, ticketed)}</p>}
		</div>
	);
}
