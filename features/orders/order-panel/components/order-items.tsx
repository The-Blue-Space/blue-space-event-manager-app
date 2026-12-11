import { OrderDetail } from "@/types/manager-orders.types";
import { firstName } from "../../lib/money";
import AddonLine from "./addon-line";
import AddonOnlyNote from "./addon-only-note";
import PanelBlock from "./panel-block";
import TicketLine from "./ticket-line";

const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** "2 tickets and 1 add-on": each ticket, then each add-on. */
export default function OrderItems({ order }: { order: OrderDetail }) {
	const addonUnits = order.addons.reduce((sum, addon) => sum + addon.quantity, 0);
	const title = [order.tickets.length && count(order.tickets.length, "ticket"), addonUnits && count(addonUnits, "add-on")].filter(Boolean).join(" and ");
	const buyer = firstName(order.buyer.name);
	if (!title) return null;
	return (
		<>
			<PanelBlock title={title}>
				<ul className="border-b border-auth-line">
					{order.tickets.map((ticket) => (
						<TicketLine key={ticket.user_ticket_id} ticket={ticket} />
					))}
					{order.addons.map((addon) => (
						<AddonLine key={addon.addon_id} addon={addon} buyer={buyer} />
					))}
				</ul>
			</PanelBlock>
			{!order.tickets.length && <AddonOnlyNote name={buyer} />}
		</>
	);
}
