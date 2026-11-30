"use client";
import { Pill } from "@/features/home/dashboard/ui";
import { Guest } from "@/types/guests.types";
import { Asking } from "../lib/asking";
import { describe, ticketSummary } from "../lib/guest-status";
import { when } from "../lib/when";
import Avatar from "./avatar";
import Person from "./person";
import RowAction from "./row-action";
import RowMenu from "./row-menu";

type GuestRowProps = {
	guest: Guest;
	ticketed: boolean;
	busy: boolean;
	onAsk: (asking: Asking) => void;
	onInvite: (guest: Guest) => void;
	onTickets: (guest: Guest) => void;
};

/** One person on the list: who they are, where they stand, and what to do about them. */
export default function GuestRow({ guest, ticketed, busy, onAsk, onInvite, onTickets }: GuestRowProps) {
	const status = describe(guest);
	return (
		<tr className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-3 sm:table-row sm:p-0">
			<td className="flex min-w-0 flex-[1_1_0%] items-center gap-3 sm:px-4 sm:py-3">
				<Avatar name={guest.name} />
				<Person guest={guest} />
			</td>
			{ticketed && <td className="order-3 w-full pl-12 text-[14px] text-auth-ink sm:order-none sm:w-auto sm:px-4 sm:py-3">{ticketSummary(guest) || "No tickets yet"}</td>}
			<td className="order-4 pl-12 sm:order-none sm:px-4 sm:py-3">
				<div className="grid justify-items-start gap-0.5">
					<Pill tone={status.tone}>{status.label}</Pill>
					{!ticketed && <span className="text-[13px] text-auth-muted">{status.dated}</span>}
				</div>
			</td>
			{ticketed && <td className="order-5 text-[13px] text-auth-muted sm:order-none sm:px-4 sm:py-3 sm:text-[14px]">{when(guest.since)}</td>}
			<td className="order-2 ml-auto sm:order-none sm:px-4 sm:py-3">
				<div className="flex items-center justify-end gap-1">
					<RowAction guest={guest} busy={busy} onAsk={onAsk} onInvite={onInvite} />
					<RowMenu guest={guest} ticketed={ticketed} onAsk={onAsk} onTickets={onTickets} />
				</div>
			</td>
		</tr>
	);
}
