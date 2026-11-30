"use client";
import { Ban, Check, UserMinus } from "lucide-react";
import ConfirmDialog from "@/components/app/confirm-dialog";
import { blockGuest, removeGuest, unblockGuest } from "@/services/guests";
import { Asking } from "../lib/asking";

type ConfirmGuestActionProps = {
	asking: Asking;
	title: string;
	ticketed: boolean;
	onClose: () => void;
	onDone: (note: string) => void;
};

const firstName = (name: string) => name.split(/\s+/)[0] || name;

function copyFor(asking: NonNullable<Asking>, title: string, ticketed: boolean) {
	const { guest } = asking;
	switch (asking.kind) {
		case "remove":
			return {
				title: `Remove ${guest.name} from the list?`,
				text: `We email ${guest.account_waiting ? "them" : firstName(guest.name)} to say so, and their code stops working. You can invite them again later.`,
				confirm: "Remove",
				icon: <UserMinus />,
				run: () => removeGuest(guest.id),
				done: `${guest.name} is off the list. We emailed them, and their code stops working.`,
			};
		case "withdraw":
			return {
				title: `Withdraw ${guest.name}’s invite?`,
				text: "We email them to let them know, and their code stops working. You can invite them again later.",
				confirm: "Withdraw invite",
				icon: <Ban />,
				run: () => removeGuest(guest.id),
				done: `Invite withdrawn. We emailed ${guest.name}, and their code stops working.`,
			};
		case "block":
			return {
				title: `Block ${guest.name}?`,
				text: `They can’t get into ${title} or add photos to its album, and we email them to say so. ${ticketed ? "Their ticket stays as it is. To refund it, revoke it on the Tickets tab. " : ""}You can unblock them later from Blocked.`,
				confirm: "Block",
				icon: <Ban />,
				run: () => blockGuest(guest.id),
				done: `${guest.name} is blocked. We emailed them.`,
			};
		case "unblock":
			return {
				title: `Unblock ${guest.name}?`,
				text: "They can get in again with their ticket or code.",
				confirm: "Unblock",
				icon: <Check />,
				tone: "primary" as const,
				run: () => unblockGuest(guest.id),
				done: `${guest.name} is unblocked.`,
			};
	}
}

/** Asks before removing, withdrawing, blocking or unblocking someone. */
export default function ConfirmGuestAction({ asking, title, ticketed, onClose, onDone }: ConfirmGuestActionProps) {
	const copy = asking ? copyFor(asking, title, ticketed) : null;
	return (
		<ConfirmDialog
			open={Boolean(copy)}
			onOpenChange={(open) => !open && onClose()}
			title={copy?.title ?? ""}
			text={copy?.text ?? ""}
			confirmLabel={copy?.confirm ?? ""}
			tone={copy && "tone" in copy ? copy.tone : undefined}
			icon={copy?.icon ?? null}
			onConfirm={async () => {
				if (!copy) return;
				await copy.run();
				onDone(copy.done);
			}}
		/>
	);
}
