import { OrderTicket } from "@/types/manager-orders.types";
import { naira } from "../../lib/money";

type RefundSummaryProps = { name: string; back: number; payout: number; chosen: OrderTicket[]; total: number; addons: boolean };

function stops(chosen: OrderTicket[], total: number) {
	const count = chosen.length;
	if (count === 1) {
		const [ticket] = chosen;
		return total === 1 ? "The ticket stops working" : `The ${ticket.ticket_type} ticket${ticket.code ? ` ${ticket.code}` : ""} stops working`;
	}
	return count === 2 && total === 2 ? "Both tickets stop working" : `The ${count} tickets stop working`;
}

/** What the refund does: what goes back, the payout, the tickets and the email. */
export default function RefundSummary({ name, back, payout, chosen, total, addons }: RefundSummaryProps) {
	return (
		<ul className="grid gap-2 rounded-xl bg-auth-page px-4 py-3.5 text-[14px] leading-[1.45]">
			{back > 0 && (
				<li>
					{name} gets back <strong>{naira(back)}</strong>.
				</li>
			)}
			{payout > 0 && (
				<li>
					Your payout for this event goes down by <strong>{naira(payout)}</strong>.
				</li>
			)}
			<li>
				{chosen.length ? stops(chosen, total) : "The tickets you choose stop working"}, and we email {name}.
			</li>
			{addons && <li>Add-ons in this order aren’t refunded.</li>}
		</ul>
	);
}
