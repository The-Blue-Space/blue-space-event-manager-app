import { StatusPill } from "@/features/events/manage-event/tabs/tickets/ui";
import { OrderStatus, OrderTicket } from "@/types/manager-orders.types";
import { orderStatus } from "../lib/order-status";

export default function OrderStatusPill({ status, tickets }: { status: OrderStatus; tickets?: OrderTicket[] }) {
	const { label, tone } = orderStatus(status, tickets);
	return <StatusPill tone={tone}>{label}</StatusPill>;
}
