import { OrderDetail } from "@/types/manager-orders.types";
import { amountOrFree, firstName, minus, naira } from "./money";

export type MoneyRow = { label: string; value: string };

/** One name for the discount when every discounted ticket had the same one, else "Discount". */
function discountLabel(order: OrderDetail) {
	const names = new Set(order.tickets.filter((ticket) => ticket.discount_kobo > 0).map((ticket) => ticket.discount ?? ""));
	const [only] = Array.from(names);
	return names.size === 1 && only ? only : "Discount";
}

/** The Money block, top to bottom, and the "You get" line under the rule. */
export function moneyRows(order: OrderDetail): { rows: MoneyRow[]; youGet: MoneyRow } {
	const { money } = order;
	const first = firstName(order.buyer.name);
	const late = order.status === "late_refunded";
	const rows: MoneyRow[] = money.lines.map((line) => ({ label: line.label, value: amountOrFree(line.amount_kobo) }));

	if (money.discount_kobo > 0) rows.push({ label: discountLabel(order), value: minus(money.discount_kobo) });
	if (!late && money.guest_fee_kobo > 0) rows.push({ label: `Blue Space fee, paid by ${first}`, value: naira(money.guest_fee_kobo) });
	if (money.paid_kobo > 0) rows.push({ label: `${first} paid`, value: naira(money.paid_kobo) });
	if (!late && money.absorbed_fee_kobo > 0) rows.push({ label: "Blue Space fee, from your price", value: minus(money.absorbed_fee_kobo) });
	if (money.refunded_kobo > 0) rows.push({ label: `Refunded to ${first}`, value: minus(money.refunded_kobo) });

	return { rows, youGet: { label: "You get", value: naira(money.organizer_kobo) } };
}
