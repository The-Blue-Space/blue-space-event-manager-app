import Link from "next/link";
import { Info } from "lucide-react";

/** Under Refund requests: guests ask in the app, and the answer is given on the Refunds page for now. */
export default function RefundRequestsNote() {
	return (
		<p className="flex items-start gap-2 rounded-[10px] bg-auth-warning-soft px-3.5 py-3 text-[14px] leading-normal text-auth-warning">
			<Info aria-hidden="true" className="mt-0.5 size-[18px] shrink-0" />
			<span>
				Guests ask from the Blue Space app. Approve or decline their requests on the{" "}
				<Link href="/refunds" className="font-semibold underline underline-offset-2">
					Refunds page
				</Link>
				.
			</span>
		</p>
	);
}
