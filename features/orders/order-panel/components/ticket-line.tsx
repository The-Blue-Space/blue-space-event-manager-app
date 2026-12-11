import { OrderTicket } from "@/types/manager-orders.types";
import { amountOrFree } from "../../lib/money";

const STATE: Record<OrderTicket["status"], string> = { paid: "", refund_requested: " · Refund asked", refunded: " · Refunded" };

/** One ticket: its type, its code, whether it got in, and its price. */
export default function TicketLine({ ticket }: { ticket: OrderTicket }) {
	return (
		<li className="flex items-center gap-3 border-t border-auth-info-soft py-[11px] first:border-auth-line">
			<div className="min-w-0 flex-1">
				<p className="text-[14px] font-bold">{ticket.ticket_type}</p>
				<p className="mt-0.5 text-[13px] text-auth-muted">
					{ticket.code && (
						<>
							Code <span className="font-mono text-auth-ink">{ticket.code}</span> ·{" "}
						</>
					)}
					{ticket.checked_in ? "Checked in" : "Not checked in"}
					{STATE[ticket.status]}
				</p>
			</div>
			<span className="text-[14px] font-semibold tabular-nums">{amountOrFree(ticket.amount_kobo)}</span>
		</li>
	);
}
