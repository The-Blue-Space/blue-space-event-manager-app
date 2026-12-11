import { OrderDetail } from "@/types/manager-orders.types";
import { absorbedNote } from "../../lib/absorbed";
import { moneyRows } from "../../lib/money-rows";
import AbsorbedNote from "./absorbed-note";
import MoneyRow from "./money-row";
import PanelBlock from "./panel-block";

/** The lines, the Blue Space fee, what the guest paid, anything refunded, and what the organizer gets. */
export default function OrderMoney({ order }: { order: OrderDetail }) {
	const { rows, youGet } = moneyRows(order);
	return (
		<PanelBlock title="Money">
			<dl className="grid gap-2">
				{rows.map((row, index) => (
					<MoneyRow key={`${row.label}-${index}`} label={row.label} value={row.value} />
				))}
				<MoneyRow label={youGet.label} value={youGet.value} total />
			</dl>
			<AbsorbedNote text={absorbedNote(order)} />
		</PanelBlock>
	);
}
