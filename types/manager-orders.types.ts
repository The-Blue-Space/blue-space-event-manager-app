// Shape of GET /v1/manager/orders and /v1/manager/orders/:reference. Money is integer kobo; instants are RFC3339.

export type OrdersView = "all" | "paid" | "refund_requests" | "refunded";

export type OrderStatus = "paid" | "free" | "late_refunded" | "refund_requested" | "partly_refunded" | "refunded";

export type OrderBuyer = {
	id: string | null;
	name: string;
	username: string | null;
	email: string | null;
	avatar_url: string | null;
};

export type OrderRow = {
	reference: string;
	code: string;
	event_id: string;
	event_title: string;
	buyer: OrderBuyer;
	tickets: number;
	addons: number;
	/** "2 × Regular, 1 add-on" or "Parking (add-on only)" */
	items: string;
	paid_kobo: number;
	organizer_kobo: number;
	status: OrderStatus;
	at: string;
};

export type OrdersPage = {
	items: OrderRow[];
	counts: Record<OrdersView, number>;
	last_30_days: { orders: number; tickets: number; sales_kobo: number };
	page: number;
	limit: number;
	total: number;
};

export type OrderRefund = {
	id: string;
	status: string;
	reason: string;
	notes: string | null;
	amount_kobo: number;
	requested_at: string;
	completed_at: string | null;
};

export type OrderTicket = {
	user_ticket_id: string;
	payment_id: string;
	ticket_type: string;
	code: string | null;
	checked_in: boolean;
	checked_in_at: string | null;
	status: "paid" | "refund_requested" | "refunded";
	/** the price after any discount */
	amount_kobo: number;
	/** what the guest paid for it, any fee on top included */
	charged_kobo: number;
	fee_kobo: number;
	organizer_kobo: number;
	discount_kobo: number;
	discount: string | null;
	refund: OrderRefund | null;
};

/** Code and collected are only set for add-ons bought without a ticket. */
export type OrderAddon = {
	addon_id: string;
	name: string;
	quantity: number;
	code: string | null;
	collected: boolean;
	collected_at: string | null;
	amount_kobo: number;
	fee_on_top: boolean;
};

export type OrderMoney = {
	/** "2 × Regular" at list price */
	lines: { label: string; amount_kobo: number }[];
	discount_kobo: number;
	guest_fee_kobo: number;
	absorbed_fee_kobo: number;
	paid_kobo: number;
	organizer_kobo: number;
	refunded_kobo: number;
};

export type OrderHistoryItem = {
	kind: "started" | "paid" | "paid_late" | "refunded";
	at: string | null;
	held_until?: string | null;
	channel?: string | null;
	amount_kobo?: number;
	status?: string;
	/** a late payment sent back by Blue Space */
	automatic?: boolean;
};

export type OrderPolicy = {
	type: "no-refund" | "partial-refund" | "full-refund" | "";
	days: number | null;
	percentage: number | null;
	/** the last moment guests can ask themselves */
	ask_until: string | null;
};

export type OrderDetail = {
	reference: string;
	code: string;
	status: OrderStatus;
	event_id: string;
	event_title: string;
	event_starts_at: string | null;
	buyer: OrderBuyer;
	created_at: string;
	paid_at: string | null;
	tickets: OrderTicket[];
	addons: OrderAddon[];
	money: OrderMoney;
	/** newest first */
	history: OrderHistoryItem[];
	policy: OrderPolicy;
};

export type RefundWhy = "guest_asked" | "event_cancelled" | "other";
