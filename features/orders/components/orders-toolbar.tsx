"use client";
import Chips from "@/features/events/guests/components/chips";
import SearchBox from "@/features/events/guests/components/search-box";
import { SelectFieldOption } from "@/components/app/select-field";
import { OrdersView } from "@/types/manager-orders.types";
import CsvButton from "./csv-button";
import EventFilter from "./event-filter";

const LABELS: Record<OrdersView, string> = { all: "All", paid: "Paid", refund_requests: "Refund requests", refunded: "Refunded" };

type OrdersToolbarProps = {
	view: OrdersView;
	counts?: Record<OrdersView, number>;
	search: string;
	event: string;
	eventOptions: SelectFieldOption[];
	downloading: boolean;
	onView: (view: OrdersView) => void;
	onSearch: (search: string) => void;
	onEvent: (event: string) => void;
	onDownload: () => void;
};

/** The views with their counts, then search, the event filter and the CSV. */
export default function OrdersToolbar({ view, counts, search, event, eventOptions, downloading, onView, onSearch, onEvent, onDownload }: OrdersToolbarProps) {
	const chips = (Object.keys(LABELS) as OrdersView[]).map((id) => ({ id, label: LABELS[id], count: counts?.[id] ?? 0 }));
	return (
		<div className="grid gap-3.5">
			<Chips items={chips} value={view} onChange={onView} />
			<div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
				<SearchBox value={search} onChange={onSearch} label="Search orders" placeholder="Search by name, email or ticket code" />
				<EventFilter value={event} options={eventOptions} onChange={onEvent} />
				<span className="hidden flex-1 sm:block" />
				<CsvButton busy={downloading} onClick={onDownload} />
			</div>
		</div>
	);
}
