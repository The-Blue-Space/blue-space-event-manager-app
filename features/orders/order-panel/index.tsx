"use client";
import { firstName } from "../lib/money";
import OrderStatusPill from "../components/order-status-pill";
import RefundDialog from "../refund-dialog";
import LateRefundNote from "./components/late-refund-note";
import OrderBuyer from "./components/order-buyer";
import OrderEventLine from "./components/order-event-line";
import OrderFooter from "./components/order-footer";
import OrderHistory from "./components/order-history";
import OrderItems from "./components/order-items";
import OrderMoney from "./components/order-money";
import OrderRefunds from "./components/order-refunds";
import PanelShell from "./components/panel-shell";
import PanelState from "./components/panel-state";
import useOrder from "./use-order";

/** One order: who bought, what, the money, refunds and what happened, with Refund this order. */
export default function OrderPanel({ reference, onClose }: { reference: string | null; onClose: () => void }) {
	const { query, order, open, refunding, setRefunding, refunded } = useOrder(reference);
	return (
		<PanelShell open={open} onClose={onClose} title={order ? `Order ${order.code}` : "Order"} pill={order && <OrderStatusPill status={order.status} tickets={order.tickets} />}>
			{order ? (
				<>
					<OrderBuyer buyer={order.buyer} />
					<OrderEventLine id={order.event_id} title={order.event_title} startsAt={order.event_starts_at} />
					{order.status === "late_refunded" ? <LateRefundNote name={firstName(order.buyer.name)} /> : <OrderItems order={order} />}
					<OrderMoney order={order} />
					<OrderRefunds order={order} onRefund={() => setRefunding(true)} />
					<OrderHistory order={order} />
					<OrderFooter code={order.code} reference={order.reference} paid={order.money.paid_kobo > 0} />
					<RefundDialog order={order} open={refunding} onClose={() => setRefunding(false)} onRefunded={refunded} />
				</>
			) : (
				<PanelState failed={query.isError} onRetry={() => query.refetch()} />
			)}
		</PanelShell>
	);
}
