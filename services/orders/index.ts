import axios from "@/lib/axios";
import buildQueryString from "@/lib/build-query-string";
import { OrderDetail, OrdersPage, OrdersView, RefundWhy } from "@/types/manager-orders.types";

export type OrdersParams = { view: OrdersView; eventId?: string; search?: string; page?: number; limit?: number };

type Page = { page: number; limit: number; total: number };

const filters = ({ view, eventId, search }: OrdersParams) => ({ view, event_id: eventId || undefined, search: search?.trim() || undefined });

/** One page of the organizer's orders, one row per checkout, with the view counts and the last 30 days. */
export async function getOrders(params: OrdersParams): Promise<OrdersPage> {
	const query = buildQueryString({ ...filters(params), page: params.page, limit: params.limit });
	const response = await axios.get<{ data: Omit<OrdersPage, keyof Page>; page: Page }>(`/v1/manager/orders?${query}`);
	const { data, page } = response.data;
	return { ...data, page: page.page, limit: page.limit, total: page.total };
}

export async function getOrder(reference: string): Promise<OrderDetail> {
	const response = await axios.get<{ data: OrderDetail }>(`/v1/manager/orders/${encodeURIComponent(reference)}`);
	return response.data.data;
}

/** Refunds the chosen tickets, or every ticket when none are chosen. */
export async function refundOrder(reference: string, body: { user_ticket_ids?: string[]; why: RefundWhy }) {
	const response = await axios.post<{ data: { refunded_kobo: number; order: OrderDetail } }>(`/v1/manager/orders/${encodeURIComponent(reference)}/refund`, body);
	return response.data.data;
}

/** Every order matching the view and filters, as a CSV file. */
export async function downloadOrdersCsv(params: OrdersParams): Promise<Blob> {
	const response = await axios.get<Blob>(`/v1/manager/orders/export?${buildQueryString(filters(params))}`, { responseType: "blob" });
	return response.data;
}
