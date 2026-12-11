import Avatar from "@/features/events/guests/components/avatar";
import { OrderBuyer as Buyer } from "@/types/manager-orders.types";

/** Who bought: name, then @username and email. */
export default function OrderBuyer({ buyer }: { buyer: Buyer }) {
	const handle = [buyer.username && `@${buyer.username}`, buyer.email].filter(Boolean).join(" · ");
	return (
		<div className="flex items-center gap-3">
			<Avatar name={buyer.name} />
			<div className="grid min-w-0">
				<p className="truncate text-[16px] font-bold">{buyer.name}</p>
				{handle && <p className="truncate text-[13px] text-auth-muted">{handle}</p>}
			</div>
		</div>
	);
}
