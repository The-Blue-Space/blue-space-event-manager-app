import { OrderDetail } from "@/types/manager-orders.types";
import { firstName } from "./money";

const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : (names[0] ?? ""));

/** "You chose to take the fee from your price for VIP, …", naming only the ticket types and add-ons it applies to. */
export function absorbedNote(order: OrderDetail) {
	if (order.status === "late_refunded" || order.money.absorbed_fee_kobo <= 0) return "";
	const tickets = order.tickets.filter((ticket) => ticket.amount_kobo > 0);
	const addons = order.addons.filter((addon) => addon.amount_kobo > 0);
	const absorbedTickets = tickets.filter((ticket) => ticket.charged_kobo === ticket.amount_kobo);
	const absorbedAddons = addons.filter((addon) => !addon.fee_on_top);
	const names = Array.from(new Set([...absorbedTickets.map((ticket) => ticket.ticket_type), ...absorbedAddons.map((addon) => addon.name)]));
	if (!names.length) return "";

	const first = firstName(order.buyer.name);
	const every = absorbedTickets.length === tickets.length && absorbedAddons.length === addons.length;
	if (!every) return `You chose to take the fee from your price for ${list(names)}, so ${first} paid nothing on top for ${names.length > 1 ? "them" : "it"}.`;
	const kind = addons.length ? (tickets.length ? "" : "add-on ") : "ticket ";
	return `You chose to take the fee from your price for ${list(names)}, so ${first} paid the ${kind}price and nothing more.`;
}
