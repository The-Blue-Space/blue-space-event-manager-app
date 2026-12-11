"use client";
import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getOrder } from "@/services/orders";
import { OrderDetail } from "@/types/manager-orders.types";

/** One order opened from the list, and the refund dialog over it. */
export default function useOrder(reference: string | null) {
	const queryClient = useQueryClient();
	const [refunding, setRefunding] = React.useState(false);
	const [shown, setShown] = React.useState<string | null>(reference);
	React.useEffect(() => {
		if (reference) setShown(reference);
		setRefunding(false);
	}, [reference]);

	const query = useQuery({
		queryKey: ["manager-order", shown],
		queryFn: () => getOrder(shown as string),
		enabled: Boolean(shown),
	});

	const refunded = React.useCallback(
		(order: OrderDetail) => {
			queryClient.setQueryData(["manager-order", order.reference], order);
			for (const key of [["manager-orders"], ["manager-order", order.reference], ["home-dashboard"], ["event-summary", order.event_id], ["guests", order.event_id]]) {
				queryClient.invalidateQueries({ queryKey: key });
			}
		},
		[queryClient]
	);

	return { query, order: query.data, open: Boolean(reference), refunding, setRefunding, refunded };
}
