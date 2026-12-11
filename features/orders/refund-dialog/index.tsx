"use client";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { OrderDetail } from "@/types/manager-orders.types";
import { firstName, naira } from "../lib/money";
import { refundSums } from "../lib/refund-sums";
import RefundActions from "./components/refund-actions";
import RefundChoice from "./components/refund-choice";
import RefundHeader from "./components/refund-header";
import RefundSummary from "./components/refund-summary";
import TicketPicker from "./components/ticket-picker";
import WhyField from "./components/why-field";
import useRefund from "./use-refund";

type RefundDialogProps = { order: OrderDetail; open: boolean; onClose: () => void; onRefunded: (order: OrderDetail) => void };

/** Refunding an order yourself: which tickets, why, and what it does. */
export default function RefundDialog({ order, open, onClose, onRefunded }: RefundDialogProps) {
	const refund = useRefund(order, open, (next) => {
		onRefunded(next);
		onClose();
	});
	const first = firstName(order.buyer.name);
	const all = refundSums(refund.tickets);
	const asked = order.tickets.some((ticket) => ticket.status === "refund_requested");
	const many = refund.tickets.length > 1;
	const choices = [
		{
			value: "all" as const,
			title: refund.tickets.length === 2 ? "Both tickets" : `All ${refund.tickets.length} tickets`,
			detail: all.back > 0 ? `${naira(all.back)} back${all.back === order.money.paid_kobo ? `, everything ${first} paid` : ""}` : "Every ticket in this order",
		},
		{ value: "some" as const, title: "Choose tickets", detail: "For when only some of them can’t come" },
	];

	return (
		<DialogPrimitive.Root open={open} onOpenChange={(next) => !next && !refund.busy && onClose()}>
			<DialogPrimitive.Portal>
				<DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[rgba(25,24,55,0.32)] data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
				<DialogPrimitive.Content
					className="fixed left-1/2 top-1/2 z-50 grid max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 gap-[18px] overflow-y-auto rounded-2xl bg-white p-6 font-manrope text-auth-ink shadow-[0_24px_64px_-24px_rgba(25,24,55,0.45)] focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 motion-reduce:animate-none"
				>
					<RefundHeader title={`Refund ${order.buyer.name}’s order?`} subtitle={`${order.event_title} · Order ${order.code}`} busy={refund.busy} />
					<DialogPrimitive.Description className="-mt-1.5 text-[14px] leading-normal">
						{asked
							? `${first}’s request in the app is answered on the Refunds page. Use this for the other tickets, when they asked you another way (a call, a DM), or you can’t have them anymore.`
							: `${first} didn’t ask in the app. Use this when they asked you another way (a call, a DM), or you can’t have them anymore. Requests made in the app come in under Refund requests.`}
					</DialogPrimitive.Description>
					{many && (
						<RefundChoice choices={choices} value={refund.mode} onChange={refund.setMode}>
							<TicketPicker tickets={refund.tickets} chosen={refund.chosen} onToggle={refund.toggle} />
						</RefundChoice>
					)}
					<WhyField value={refund.why} onChange={refund.setWhy} />
					<RefundSummary
						name={first}
						back={refund.sums.back}
						payout={refund.sums.payout}
						chosen={refund.selected}
						total={order.tickets.length}
						addons={order.addons.length > 0}
					/>
					<RefundActions
						label={refund.sums.back > 0 ? `Refund ${naira(refund.sums.back)}` : "Refund"}
						busy={refund.busy}
						disabled={!refund.selected.length}
						onConfirm={refund.submit}
					/>
				</DialogPrimitive.Content>
			</DialogPrimitive.Portal>
		</DialogPrimitive.Root>
	);
}
