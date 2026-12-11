"use client";
import * as React from "react";
import { toast } from "sonner";
import ensureError from "@/lib/ensure-error";
import { refundOrder } from "@/services/orders";
import { OrderDetail, RefundWhy } from "@/types/manager-orders.types";
import { firstName, naira } from "../lib/money";
import { refundable, refundSums } from "../lib/refund-sums";

export type RefundMode = "all" | "some";

/** The refund dialog: which tickets, why, the sums, and sending it. */
export default function useRefund(order: OrderDetail, open: boolean, onDone: (order: OrderDetail) => void) {
	const [mode, setMode] = React.useState<RefundMode>("all");
	const [chosen, setChosen] = React.useState<string[]>([]);
	const [why, setWhy] = React.useState<RefundWhy>("guest_asked");
	const [busy, setBusy] = React.useState(false);
	React.useEffect(() => {
		if (!open) return;
		setMode("all");
		setChosen([]);
		setWhy("guest_asked");
	}, [open]);

	const tickets = refundable(order.tickets);
	const selected = mode === "all" ? tickets : tickets.filter((ticket) => chosen.includes(ticket.user_ticket_id));
	const sums = refundSums(selected);
	const toggle = (id: string) => setChosen((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

	const submit = async () => {
		if (!selected.length) return;
		setBusy(true);
		try {
			const result = await refundOrder(order.reference, { user_ticket_ids: selected.map((ticket) => ticket.user_ticket_id), why });
			const first = firstName(order.buyer.name);
			toast.success(result.refunded_kobo > 0 ? `Refunded ${naira(result.refunded_kobo)}. We emailed ${first}.` : `Done. We emailed ${first}.`);
			onDone(result.order);
		} catch (error) {
			toast.error(ensureError(error).message || "The refund didn’t go through. Try again.");
		} finally {
			setBusy(false);
		}
	};

	return { mode, setMode, chosen, toggle, why, setWhy, busy, tickets, selected, sums, submit };
}
