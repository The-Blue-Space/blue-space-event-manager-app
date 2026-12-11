import Link from "next/link";
import { shortWhen } from "@/features/events/manage-event/tabs/tickets/format";

/** "Harmattan Live · Sat 19 Dec, 6:00 PM", the name linking to the event. */
export default function OrderEventLine({ id, title, startsAt }: { id: string; title: string; startsAt: string | null }) {
	return (
		<p className="-mt-2 text-[14px] text-auth-muted">
			<Link href={`/events/${id}`} className="font-semibold text-auth-link hover:text-primary-500">
				{title}
			</Link>
			{startsAt && ` · ${shortWhen(new Date(startsAt).getTime())}`}
		</p>
	);
}
