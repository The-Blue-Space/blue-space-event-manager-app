import { OrderAddon } from "@/types/manager-orders.types";
import { amountOrFree } from "../../lib/money";

/** One add-on. Bought alone it has its own code to collect it; with tickets it goes with them. */
export default function AddonLine({ addon, buyer }: { addon: OrderAddon; buyer: string }) {
	return (
		<li className="flex items-center gap-3 border-t border-auth-info-soft py-[11px] first:border-auth-line">
			<div className="min-w-0 flex-1">
				<p className="text-[14px] font-bold">
					{addon.quantity > 1 && `${addon.quantity} × `}
					{addon.name} · add-on
				</p>
				<p className="mt-0.5 text-[13px] text-auth-muted">
					{addon.code ? (
						<>
							Code <span className="font-mono text-auth-ink">{addon.code}</span> · {addon.collected ? "Collected" : "Not collected"}
						</>
					) : (
						`Handed over at the door when ${buyer}’s ticket is scanned`
					)}
				</p>
			</div>
			<span className="text-[14px] font-semibold tabular-nums">{amountOrFree(addon.amount_kobo)}</span>
		</li>
	);
}
