import Link from "next/link";
import { ScrollText } from "lucide-react";
import { primaryButton } from "@/features/events/guests/lib/buttons";

/** Before the first order: what this page will hold. */
export default function OrdersEmpty() {
	return (
		<section aria-labelledby="orders-empty" className="grid justify-items-start gap-3 rounded-2xl border border-dashed border-auth-field bg-auth-page p-6 sm:p-10">
			<ScrollText aria-hidden="true" className="size-7 text-primary-500" />
			<h2 id="orders-empty" className="text-[18px] font-bold text-auth-ink">
				No orders yet
			</h2>
			<p className="max-w-[60ch] text-[15px] leading-normal text-auth-muted">
				When guests buy tickets to your events, every order shows up here: who bought, which tickets, and what you get. Refund requests from guests land here
				too.
			</p>
			<Link href="/events" className={primaryButton}>
				Go to your events
			</Link>
		</section>
	);
}
