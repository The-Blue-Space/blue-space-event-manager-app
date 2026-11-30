"use client";
import { UserPlus } from "lucide-react";
import { formatCount } from "@/features/home/dashboard/format";
import { GuestSummary } from "@/types/guests.types";
import { outlineButton, primaryButton } from "../lib/buttons";

type GuestsHeaderProps = { summary: GuestSummary; ticketed: boolean; nobodyYet: boolean; onInvite: () => void; onTickets: () => void };

function summaryLine({ invited, going, cant_go, no_reply }: GuestSummary) {
	return [
		`${formatCount(invited)} invited`,
		going ? `${formatCount(going)} going` : "",
		cant_go ? `${formatCount(cant_go)} can’t go` : "",
		no_reply ? `${formatCount(no_reply)} haven’t replied` : "",
	]
		.filter(Boolean)
		.join(" · ");
}

/** "Guests", what the list adds up to, and Invite guests. */
export default function GuestsHeader({ summary, ticketed, nobodyYet, onInvite, onTickets }: GuestsHeaderProps) {
	return (
		<div className="flex flex-wrap items-start justify-between gap-4">
			<div className="grid max-w-[64ch] gap-1">
				<h2 className="text-[20px] font-bold text-auth-ink">Guests</h2>
				<p className="text-[14px] text-auth-muted">
					{ticketed ? (
						<>
							Everyone who buys a ticket is added here, one row per person. Tickets, check-in and refunds are on the{" "}
							<button type="button" onClick={onTickets} className="font-semibold text-auth-link hover:text-primary-500">
								Tickets
							</button>{" "}
							tab.
						</>
					) : nobodyYet ? (
						"No one yet"
					) : (
						summaryLine(summary)
					)}
				</p>
			</div>
			{!(nobodyYet && !ticketed) && (
				<button type="button" onClick={onInvite} className={ticketed ? outlineButton : primaryButton}>
					<UserPlus aria-hidden="true" className="size-4" />
					Invite guests
				</button>
			)}
		</div>
	);
}
