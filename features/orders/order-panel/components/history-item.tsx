import classNames from "classnames";
import { HistoryTone } from "../../lib/history-lines";

const DOT: Record<HistoryTone, string> = { start: "bg-auth-field", paid: "bg-auth-success", refund: "bg-auth-muted", problem: "bg-auth-error" };

export default function HistoryItem({ text, tone, at }: { text: string; tone: HistoryTone; at: string }) {
	return (
		<li className="flex gap-3 py-1.5 text-[14px]">
			<span aria-hidden="true" className={classNames("mt-1.5 size-2 shrink-0 rounded-full", DOT[tone])} />
			<span className="flex-1">{text}</span>
			{at && <span className="whitespace-nowrap text-[13px] text-auth-muted">{at}</span>}
		</li>
	);
}
