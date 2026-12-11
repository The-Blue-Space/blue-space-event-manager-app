import { PillTone } from "@/features/events/manage-event/tabs/tickets/ui";
import { OrderStatus, OrderTicket } from "@/types/manager-orders.types";

const STATUS: Record<OrderStatus, { label: string; tone: PillTone }> = {
	paid: { label: "Paid", tone: "success" },
	free: { label: "Free", tone: "neutral" },
	late_refunded: { label: "Refunded: paid late", tone: "off" },
	refund_requested: { label: "Refund asked", tone: "warning" },
	partly_refunded: { label: "Partly refunded", tone: "off" },
	refunded: { label: "Refunded", tone: "off" },
};

/** The order's pill. With its tickets, a part refund reads "1 of 2 refunded". */
export function orderStatus(status: OrderStatus, tickets?: OrderTicket[]) {
	if (status === "partly_refunded" && tickets?.length) {
		const refunded = tickets.filter((ticket) => ticket.status === "refunded").length;
		return { ...STATUS[status], label: `${refunded} of ${tickets.length} refunded` };
	}
	return STATUS[status] ?? STATUS.paid;
}
