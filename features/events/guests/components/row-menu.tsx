"use client";
import classNames from "classnames";
import { Ban, Check, MoreHorizontal, Ticket } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Guest } from "@/types/guests.types";
import { Asking } from "../lib/asking";

type RowMenuProps = { guest: Guest; ticketed: boolean; onAsk: (asking: Asking) => void; onTickets: (guest: Guest) => void };

const item = "flex h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-[14px] font-semibold focus:bg-auth-page";

/** More for one guest: their tickets, and block or unblock. */
export default function RowMenu({ guest, ticketed, onAsk, onTickets }: RowMenuProps) {
	return (
		<DropdownMenu modal={false}>
			<DropdownMenuTrigger
				aria-label={`More actions for ${guest.name}`}
				className="grid size-9 shrink-0 place-items-center rounded-lg text-auth-muted transition-colors hover:bg-auth-page hover:text-auth-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-auth-link data-[state=open]:bg-auth-page"
			>
				<MoreHorizontal aria-hidden="true" className="size-[18px]" />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="min-w-[220px] rounded-xl border-auth-line bg-white p-1.5 font-manrope text-auth-ink shadow-[0_16px_40px_-16px_rgba(25,24,55,0.35)]">
				{ticketed && guest.tickets.length > 0 && (
					<DropdownMenuItem className={classNames(item, "text-auth-ink")} onSelect={() => onTickets(guest)}>
						<Ticket aria-hidden="true" className="size-4 text-auth-muted" />
						See their tickets
					</DropdownMenuItem>
				)}
				{guest.is_blocked ? (
					<DropdownMenuItem className={classNames(item, "text-auth-ink")} onSelect={() => onAsk({ kind: "unblock", guest })}>
						<Check aria-hidden="true" className="size-4 text-auth-muted" />
						Unblock
					</DropdownMenuItem>
				) : (
					<DropdownMenuItem className={classNames(item, "text-auth-error focus:text-auth-error")} onSelect={() => onAsk({ kind: "block", guest })}>
						<Ban aria-hidden="true" className="size-4" />
						Block from this event
					</DropdownMenuItem>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
