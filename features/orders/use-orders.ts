"use client";
import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import ensureError from "@/lib/ensure-error";
import getManagerEvents from "@/services/events/get-manager-events";
import { downloadOrdersCsv, getOrders } from "@/services/orders";
import { OrdersView } from "@/types/manager-orders.types";

const PAGE_SIZE = 20;
const VIEWS: OrdersView[] = ["all", "paid", "refund_requests", "refunded"];

const asView = (value: string | null): OrdersView => VIEWS.find((view) => view === value) ?? "all";

type Change = { view?: OrdersView; search?: string; event?: string; page?: number; order?: string | null };

/** The view, search, event, page and open order live in the address, so Back and shared links keep them. */
function useListState() {
	const router = useRouter();
	const pathname = usePathname();
	const params = useSearchParams();
	const view = asView(params.get("view"));
	const search = params.get("search") ?? "";
	const event = params.get("event") ?? "";
	const page = Math.max(1, Number(params.get("page")) || 1);
	const order = params.get("order");

	const update = React.useCallback(
		(next: Change) => {
			const query = new URLSearchParams(params.toString());
			const set = (key: string, value: string | undefined | null) => (value ? query.set(key, value) : query.delete(key));
			if (next.view !== undefined) set("view", next.view === "all" ? undefined : next.view);
			if (next.search !== undefined) set("search", next.search.trim() || undefined);
			if (next.event !== undefined) set("event", next.event);
			if (next.order !== undefined) set("order", next.order);
			else set("page", next.page && next.page > 1 ? String(next.page) : undefined);
			const queryString = query.toString();
			router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
		},
		[params, pathname, router]
	);
	return { view, search, event, page, order, update };
}

/** The Orders page's list: one page of a view, the organizer's events for the filter, and the CSV. */
export default function useOrders() {
	const state = useListState();
	const { view, search, event, page, update } = state;
	const [downloading, setDownloading] = React.useState(false);
	const setSearch = React.useCallback((next: string) => update({ search: next }), [update]);

	const query = useQuery({
		queryKey: ["manager-orders", view, event, search, page],
		queryFn: () => getOrders({ view, eventId: event, search, page, limit: PAGE_SIZE }),
		placeholderData: (previous) => previous,
	});

	const events = useQuery({
		queryKey: ["manager-events", "all", "", 1, "orders-filter"],
		queryFn: () => getManagerEvents({ view: "all", limit: 50 }),
		staleTime: 60_000,
	});
	const eventOptions = React.useMemo(() => {
		const sections = events.data?.sections;
		if (!sections) return [];
		return [...sections.live.items, ...sections.upcoming.items, ...sections.past.items]
			.filter((item) => item.access_type === "ticket-based")
			.map((item) => ({ value: item.id, label: item.title }));
	}, [events.data]);

	const download = async () => {
		setDownloading(true);
		try {
			const file = await downloadOrdersCsv({ view, eventId: event, search });
			const link = document.createElement("a");
			link.href = URL.createObjectURL(file);
			link.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
			link.click();
			URL.revokeObjectURL(link.href);
		} catch (error) {
			toast.error(ensureError(error).message || "The download didn’t work. Try again.");
		} finally {
			setDownloading(false);
		}
	};

	return {
		...state,
		query,
		data: query.data,
		eventOptions,
		downloading,
		download,
		setView: (next: OrdersView) => update({ view: next }),
		setSearch,
		setEvent: (next: string) => update({ event: next === "all" ? "" : next }),
		setPage: (next: number) => {
			update({ page: next });
			window.scrollTo({ top: 0 });
		},
		open: (reference: string) => update({ order: reference }),
		close: () => update({ order: null }),
	};
}
