import classNames from "classnames";

export default function MoneyRow({ label, value, total }: { label: string; value: string; total?: boolean }) {
	return (
		<div className={classNames("flex justify-between gap-4 text-[14px]", total && "mt-0.5 border-t border-auth-line pt-2.5")}>
			<dt className={total ? "font-bold text-auth-ink" : "font-medium text-auth-muted"}>{label}</dt>
			<dd className={classNames("tabular-nums", total ? "font-bold" : "font-medium")}>{value}</dd>
		</div>
	);
}
