import { formatCount, formatNaira } from "@/features/home/dashboard/format";
import { OrdersPage } from "@/types/manager-orders.types";

/** "Orders", what it holds, and the last 30 days. */
export default function OrdersHeader({ recent }: { recent?: OrdersPage["last_30_days"] }) {
	return (
		<header className="grid gap-3">
			<div className="grid gap-1">
				<h1 className="text-[24px] font-bold tracking-[-0.01em] text-auth-ink">Orders</h1>
				<p className="text-[15px] text-auth-muted">Every ticket order across your events, and refund requests from guests.</p>
			</div>
			{recent && (
				<p className="text-[14px] text-auth-muted">
					Last 30 days: <strong className="font-bold text-auth-ink">{formatCount(recent.orders)} {recent.orders === 1 ? "order" : "orders"}</strong> ·{" "}
					<strong className="font-bold text-auth-ink">{formatCount(recent.tickets)} {recent.tickets === 1 ? "ticket" : "tickets"}</strong> ·{" "}
					<strong className="font-bold text-auth-ink">{formatNaira(recent.sales_kobo)}</strong> in ticket sales
				</p>
			)}
		</header>
	);
}
