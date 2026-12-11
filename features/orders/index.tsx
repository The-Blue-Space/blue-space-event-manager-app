"use client";
import { DashboardError } from "@/features/home/dashboard/states";
import Pager from "@/features/events/guests/components/pager";
import OrdersEmpty from "./components/orders-empty";
import OrdersHeader from "./components/orders-header";
import OrdersSkeleton from "./components/orders-skeleton";
import OrdersTable from "./components/orders-table";
import OrdersToolbar from "./components/orders-toolbar";
import RefundRequestsNote from "./components/refund-requests-note";
import OrderPanel from "./order-panel";
import useOrders from "./use-orders";

/** The Orders page: one row per checkout across the organizer's events, and the order panel. */
export default function Orders() {
	const orders = useOrders();
	const { data, query } = orders;
	const filtered = Boolean(orders.search || orders.event);
	const nothingYet = data && data.counts.all === 0 && !filtered;

	return (
		<div className="mx-auto grid w-full max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-6 px-4 pb-16 pt-6 sm:px-8 lg:px-10">
			<OrdersHeader recent={nothingYet ? undefined : data?.last_30_days} />

			{nothingYet ? (
				<OrdersEmpty />
			) : (
				<>
					<OrdersToolbar
						view={orders.view}
						counts={data?.counts}
						search={orders.search}
						event={orders.event}
						eventOptions={orders.eventOptions}
						downloading={orders.downloading}
						onView={orders.setView}
						onSearch={orders.setSearch}
						onEvent={orders.setEvent}
						onDownload={orders.download}
					/>
					{orders.view === "refund_requests" && <RefundRequestsNote />}
					{data ? (
						<>
							<OrdersTable
								orders={data.items}
								view={orders.view}
								search={orders.search}
								filtered={filtered}
								stale={query.isPlaceholderData}
								selected={orders.order}
								onOpen={orders.open}
							/>
							<Pager page={data.page} limit={data.limit} total={data.total} noun="orders" onPage={orders.setPage} />
						</>
					) : query.isError ? (
						<DashboardError onRetry={() => query.refetch()} isRetrying={query.isFetching} />
					) : (
						<OrdersSkeleton />
					)}
				</>
			)}

			<OrderPanel reference={orders.order} onClose={orders.close} />
		</div>
	);
}
