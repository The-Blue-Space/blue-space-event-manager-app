import { Info } from "lucide-react";

/** A payment that landed after the hold, sent back in full by Blue Space. */
export default function LateRefundNote({ name }: { name: string }) {
	return (
		<p className="flex items-start gap-2.5 rounded-[10px] bg-auth-page px-4 py-3.5 text-[14px] leading-normal text-auth-ink">
			<Info aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-auth-muted" />
			<span>{name}’s payment landed after the hold on this order ended, so Blue Space refunded all of it automatically. Nothing for you to do.</span>
		</p>
	);
}
