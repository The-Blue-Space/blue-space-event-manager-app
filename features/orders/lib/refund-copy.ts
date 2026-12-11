import { plural } from "@/features/events/manage-event/tabs/tickets/format";
import { OrderDetail, OrderPolicy } from "@/types/manager-orders.types";
import { firstName, naira } from "./money";
import { day } from "./when";

function policyText({ type, days, percentage }: OrderPolicy) {
	const what = type === "full-refund" ? "full refund" : percentage ? `${percentage}% refund` : "part refund";
	return `${what}${days ? ` up to ${plural(days, "day")} before` : " until the event starts"}`;
}

/** "Guests can ask for a refund until Sat 12 Dec (your policy: full refund up to 7 days before)." */
export function policySentence(policy: OrderPolicy) {
	if (!policy.type || policy.type === "no-refund") return "Guests can’t ask for a refund (your policy: no refunds).";
	if (!policy.ask_until) return `Guests can ask for a refund (your policy: ${policyText(policy)}).`;
	const over = new Date(policy.ask_until).getTime() < Date.now();
	return `Guests ${over ? "could" : "can"} ask for a refund until ${day(policy.ask_until)} (your policy: ${policyText(policy)}).`;
}

/** What refunding this order does to the organizer's money, under the policy sentence. */
export function refundNote(order: OrderDetail) {
	const { money } = order;
	if (money.guest_fee_kobo === 0 && money.absorbed_fee_kobo > 0) {
		return `Refunding gives ${firstName(order.buyer.name)} back the ${naira(money.paid_kobo)} they paid. ${naira(money.absorbed_fee_kobo)} of that comes from your other sales, because the Blue Space fee isn’t returned to you.`;
	}
	return money.guest_fee_kobo > 0 ? "You can refund an order any time. The Blue Space fee isn’t refunded." : "You can refund an order any time.";
}
