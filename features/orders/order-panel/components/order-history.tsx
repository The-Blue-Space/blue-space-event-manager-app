import { OrderDetail } from "@/types/manager-orders.types";
import { historyLines } from "../../lib/history-lines";
import HistoryItem from "./history-item";
import PanelBlock from "./panel-block";

/** What happened to the order, newest first. */
export default function OrderHistory({ order }: { order: OrderDetail }) {
	const lines = historyLines(order);
	if (!lines.length) return null;
	return (
		<PanelBlock title="History">
			<ol>
				{lines.map((line) => (
					<HistoryItem key={line.key} text={line.text} tone={line.tone} at={line.at} />
				))}
			</ol>
		</PanelBlock>
	);
}
