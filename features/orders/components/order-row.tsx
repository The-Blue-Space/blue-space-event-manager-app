"use client";
import classNames from "classnames";
import Avatar from "@/features/events/guests/components/avatar";
import { OrderRow as Order } from "@/types/manager-orders.types";
import { amountOrFree } from "../lib/money";
import { when } from "../lib/when";
import OrderStatusPill from "./order-status-pill";

/** One checkout: who bought, for which event, what, how much, where it stands and when. */
export default function OrderRow({ order, selected, onOpen }: { order: Order; selected: boolean; onOpen: (reference: string) => void }) {
	return (
		<tr
			onClick={() => onOpen(order.reference)}
			className={classNames(
				"flex cursor-pointer flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-3 transition-colors duration-150 hover:bg-auth-page sm:table-row sm:p-0",
				selected && "bg-auth-page"
			)}
		>
			<td className="flex min-w-0 flex-[1_1_0%] items-center gap-3 sm:px-4 sm:py-3">
				<Avatar name={order.buyer.name} />
				<span className="grid min-w-0">
					<button
						type="button"
						onClick={(click) => {
							click.stopPropagation();
							onOpen(order.reference);
						}}
						className="truncate text-left text-[14px] font-bold text-auth-ink hover:text-auth-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-auth-link"
					>
						{order.buyer.name}
					</button>
					<span className="truncate text-[13px] text-auth-muted">{order.buyer.email ?? (order.buyer.username ? `@${order.buyer.username}` : "")}</span>
				</span>
			</td>
			<td title={order.event_title} className="order-3 w-full truncate pl-12 text-[14px] text-auth-ink sm:order-none sm:w-auto sm:max-w-[220px] sm:px-4 sm:py-3">{order.event_title}</td>
			<td className="order-4 w-full pl-12 text-[14px] text-auth-muted sm:order-none sm:w-auto sm:px-4 sm:py-3">{order.items}</td>
			<td className="order-2 ml-auto text-[14px] font-bold tabular-nums text-auth-ink sm:order-none sm:px-4 sm:py-3">{amountOrFree(order.paid_kobo)}</td>
			<td className="order-5 pl-12 sm:order-none sm:px-4 sm:py-3">
				<OrderStatusPill status={order.status} />
			</td>
			<td className="order-6 ml-auto whitespace-nowrap text-[13px] text-auth-muted sm:order-none sm:px-4 sm:py-3">{when(order.at)}</td>
		</tr>
	);
}
