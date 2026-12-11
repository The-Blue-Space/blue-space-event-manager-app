"use client";
import { CheckRow } from "@/features/events/manage-event/tabs/tickets/ui";
import { OrderTicket } from "@/types/manager-orders.types";
import { amountOrFree } from "../../lib/money";

/** A box for each ticket that can be refunded. */
export default function TicketPicker({ tickets, chosen, onToggle }: { tickets: OrderTicket[]; chosen: string[]; onToggle: (id: string) => void }) {
	return (
		<div className="grid gap-2 pl-7">
			{tickets.map((ticket) => (
				<CheckRow key={ticket.user_ticket_id} checked={chosen.includes(ticket.user_ticket_id)} onChange={() => onToggle(ticket.user_ticket_id)}>
					<span className="flex flex-1 justify-between gap-3">
						<span>
							{ticket.ticket_type}
							{ticket.code && <span className="text-auth-muted"> · {ticket.code}</span>}
						</span>
						<span className="tabular-nums">{amountOrFree(ticket.charged_kobo)}</span>
					</span>
				</CheckRow>
			))}
		</div>
	);
}
