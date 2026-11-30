"use client";
import classNames from "classnames";
import { Guest } from "@/types/guests.types";
import { Asking } from "../lib/asking";

type RowActionProps = { guest: Guest; busy: boolean; onAsk: (asking: Asking) => void; onInvite: (guest: Guest) => void };

function actionFor(guest: Guest, onAsk: RowActionProps["onAsk"], onInvite: RowActionProps["onInvite"]) {
	if (guest.is_blocked || guest.tickets.length) return null;
	switch (guest.status) {
		case "going":
			return { label: "Remove", danger: true, run: () => onAsk({ kind: "remove", guest }) };
		case "invited":
			return { label: "Withdraw invite", danger: true, run: () => onAsk({ kind: "withdraw", guest }) };
		case "removed":
			return { label: "Invite again", danger: false, run: () => onInvite(guest) };
		case "refused":
			return { label: "Invite", danger: false, run: () => onInvite(guest) };
	}
	return null;
}

/** The one thing a host usually does next with this guest. */
export default function RowAction({ guest, busy, onAsk, onInvite }: RowActionProps) {
	const action = actionFor(guest, onAsk, onInvite);
	if (!action) return null;
	return (
		<button
			type="button"
			disabled={busy}
			onClick={action.run}
			className={classNames(
				"whitespace-nowrap px-2 text-[14px] font-semibold disabled:opacity-60",
				action.danger ? "text-auth-error hover:text-auth-error-ink" : "text-auth-link hover:text-primary-500"
			)}
		>
			{action.label}
		</button>
	);
}
