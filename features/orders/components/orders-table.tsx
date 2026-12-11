"use client";
import classNames from "classnames";
import { OrderRow as Order, OrdersView } from "@/types/manager-orders.types";
import OrderRow from "./order-row";

type OrdersTableProps = { orders: Order[]; view: OrdersView; search: string; filtered: boolean; stale: boolean; selected: string | null; onOpen: (reference: string) => void };

function emptyText(view: OrdersView, search: string, filtered: boolean) {
	if (search) return `No orders match “${search}”.`;
	const text: Record<OrdersView, string> = {
		all: "No orders for this event yet.",
		paid: "No paid orders yet.",
		refund_requests: "No refund requests waiting.",
		refunded: "Nothing has been refunded.",
	};
	return view === "all" && !filtered ? "No orders yet." : text[view];
}

/** One page of the chosen view. */
export default function OrdersTable({ orders, view, search, filtered, stale, selected, onOpen }: OrdersTableProps) {
	return (
		<div className={classNames("overflow-hidden rounded-[14px] border border-auth-line bg-white", stale && "opacity-60 transition-opacity")}>
			<table className="w-full border-collapse text-left">
				<thead className="hidden bg-auth-page text-[13px] font-semibold text-auth-muted sm:table-header-group">
					<tr>
						<th scope="col" className="px-4 py-3">Buyer</th>
						<th scope="col" className="px-4 py-3">Event</th>
						<th scope="col" className="px-4 py-3">Tickets</th>
						<th scope="col" className="px-4 py-3">Amount</th>
						<th scope="col" className="px-4 py-3">Status</th>
						<th scope="col" className="px-4 py-3">When</th>
					</tr>
				</thead>
				<tbody className="divide-y divide-auth-line">
					{orders.map((order) => (
						<OrderRow key={order.reference} order={order} selected={order.reference === selected} onOpen={onOpen} />
					))}
				</tbody>
			</table>
			{orders.length === 0 && <p className="px-4 py-10 text-center text-[14px] text-auth-muted">{emptyText(view, search, filtered)}</p>}
		</div>
	);
}
