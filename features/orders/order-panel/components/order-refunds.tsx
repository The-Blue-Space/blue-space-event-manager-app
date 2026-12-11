import Link from "next/link";
import classNames from "classnames";
import { RotateCcw } from "lucide-react";
import { outlineButton } from "@/features/events/guests/lib/buttons";
import { OrderDetail } from "@/types/manager-orders.types";
import { firstName } from "../../lib/money";
import { policySentence, refundNote } from "../../lib/refund-copy";
import { refundable } from "../../lib/refund-sums";
import PanelBlock from "./panel-block";

/** The refund policy, any request waiting in the app, and Refund this order. */
export default function OrderRefunds({ order, onRefund }: { order: OrderDetail; onRefund: () => void }) {
	if (order.status === "late_refunded" || !order.tickets.length) return null;
	const open = refundable(order.tickets);
	const asked = order.tickets.some((ticket) => ticket.status === "refund_requested");
	return (
		<PanelBlock title="Refunds">
			<p className="text-[14px] leading-normal text-auth-muted">
				{policySentence(order.policy)} {open.length ? refundNote(order) : !asked && "Every ticket in this order has been refunded."}
			</p>
			{asked && (
				<p className="text-[14px] leading-normal text-auth-muted">
					{firstName(order.buyer.name)} asked for a refund in the app. Approve or decline it on the{" "}
					<Link href="/refunds" className="font-semibold text-auth-link hover:text-primary-500">
						Refunds page
					</Link>
					.
				</p>
			)}
			{open.length > 0 && (
				<div>
					<button type="button" onClick={onRefund} className={classNames(outlineButton, "text-auth-error hover:text-auth-error-ink")}>
						<RotateCcw aria-hidden="true" className="size-4" />
						Refund this order
					</button>
				</div>
			)}
		</PanelBlock>
	);
}
