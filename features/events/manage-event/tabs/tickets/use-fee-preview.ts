"use client";
import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { getFeePreview } from "@/services/fees";
import { KOBO_PER_NAIRA } from "./format";

/** The server's fee sums for a price as it's typed, asked for once typing pauses. */
export default function useFeePreview(price: number) {
	const [settled, setSettled] = React.useState(price);
	React.useEffect(() => {
		const timer = window.setTimeout(() => setSettled(price), 350);
		return () => window.clearTimeout(timer);
	}, [price]);

	const priceKobo = settled * KOBO_PER_NAIRA;
	const query = useQuery({
		queryKey: ["fee-preview", priceKobo],
		queryFn: () => getFeePreview(priceKobo),
		enabled: priceKobo > 0,
		staleTime: Infinity,
	});
	return settled === price && priceKobo > 0 ? query.data : undefined;
}
