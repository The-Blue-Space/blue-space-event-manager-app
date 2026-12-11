import { OrderDetail, OrderHistoryItem } from "@/types/manager-orders.types";
import { naira } from "./money";
import { clock, stamp } from "./when";

export type HistoryTone = "start" | "paid" | "refund" | "problem";

const CHANNEL: Record<string, string> = {
	card: "Paid by card",
	bank_transfer: "Paid by bank transfer",
	bank: "Paid from a bank account",
	ussd: "Paid by USSD",
	mobile_money: "Paid by mobile money",
	qr: "Paid by QR code",
};

/** "tickets", "ticket", "add-on" or "add-ons": what the hold was keeping. */
function held(order: OrderDetail) {
	const tickets = order.tickets.length;
	if (tickets) return tickets === 1 ? "ticket" : "tickets";
	const addons = order.addons.reduce((sum, addon) => sum + addon.quantity, 0);
	return addons === 1 ? "add-on" : "add-ons";
}

function text(item: OrderHistoryItem, order: OrderDetail): { text: string; tone: HistoryTone } {
	switch (item.kind) {
		case "started":
			return { text: item.held_until ? `Order started, ${held(order)} held until ${clock(item.held_until)}` : "Order started", tone: "start" };
		case "paid":
		case "paid_late": {
			const paid = (item.channel && CHANNEL[item.channel]) || (order.money.paid_kobo === 0 ? "Confirmed, nothing to pay" : "Paid");
			return { text: item.kind === "paid_late" ? `${paid}, after the hold ended` : paid, tone: "paid" };
		}
		case "refunded":
			if (!item.automatic) return { text: `Refunded ${naira(item.amount_kobo ?? 0)}`, tone: "refund" };
			if (item.status === "failed") return { text: "Automatic refund didn’t go through. Blue Space is on it", tone: "problem" };
			if (item.status === "pending") return { text: "Refunding in full, automatically", tone: "refund" };
			return { text: "Refunded in full, automatically", tone: "refund" };
	}
}

const RANK: Record<OrderHistoryItem["kind"], number> = { refunded: 0, paid_late: 1, paid: 1, started: 2 };
const time = (item: OrderHistoryItem) => (item.at ? new Date(item.at).getTime() : Infinity);

/** Each thing that happened, newest first, with when. Things in the same second keep the order they happen in. */
export const historyLines = (order: OrderDetail) =>
	[...order.history]
		.sort((a, b) => Math.floor(time(b) / 1000) - Math.floor(time(a) / 1000) || RANK[a.kind] - RANK[b.kind])
		.map((item, index) => ({ key: `${item.kind}-${index}`, ...text(item, order), at: item.at ? stamp(item.at) : "" }));
