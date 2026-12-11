import axios from "@/lib/axios";
import { FeePreview } from "@/types/fees.types";

/** What guests pay and what the organizer gets for one unit at this price, with the fee taken from it or added on top. */
export async function getFeePreview(priceKobo: number): Promise<FeePreview> {
	const response = await axios.get<{ data: FeePreview }>(`/v1/fees/preview?price_kobo=${priceKobo}`);
	return response.data.data;
}
