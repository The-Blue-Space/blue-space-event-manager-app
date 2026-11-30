"use client";
import { Guest } from "@/types/guests.types";
import { outlineButton, primaryButton } from "../lib/buttons";
import { when } from "../lib/when";
import Avatar from "./avatar";

type WaitingRowProps = { guest: Guest; busy: boolean; onApprove: (guest: Guest) => void; onDecline: (guest: Guest) => void };

/** Someone who asked to join, with Decline and Approve. */
export default function WaitingRow({ guest, busy, onApprove, onDecline }: WaitingRowProps) {
	return (
		<li className="flex flex-wrap items-center gap-3 px-5 py-3">
			<Avatar name={guest.name} />
			<span className="grid min-w-0 flex-1">
				<span className="truncate text-[14px]">
					<strong className="font-bold text-auth-ink">{guest.name}</strong>
					{guest.username && <span className="text-auth-muted"> @{guest.username}</span>}
				</span>
				<span className="text-[13px] text-auth-muted">Asked in the app · {when(guest.asked)}</span>
			</span>
			<div className="flex w-full gap-2 pl-12 sm:w-auto sm:pl-0">
				<button type="button" disabled={busy} onClick={() => onDecline(guest)} className={outlineButton}>
					Decline
				</button>
				<button type="button" disabled={busy} onClick={() => onApprove(guest)} className={primaryButton}>
					Approve
				</button>
			</div>
		</li>
	);
}
