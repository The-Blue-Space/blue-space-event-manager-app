import { OrderTicket } from "@/types/manager-orders.types";

/** What a refund of these tickets sends back and takes off the payout. The server refunds each ticket's full charge. */
export function refundSums(tickets: OrderTicket[]) {
	return {
		back: tickets.reduce((sum, ticket) => sum + ticket.charged_kobo, 0),
		payout: tickets.reduce((sum, ticket) => sum + ticket.amount_kobo, 0),
	};
}

/** Tickets the organizer can refund now: paid, with no guest request waiting. */
export const refundable = (tickets: OrderTicket[]) => tickets.filter((ticket) => ticket.status === "paid");
