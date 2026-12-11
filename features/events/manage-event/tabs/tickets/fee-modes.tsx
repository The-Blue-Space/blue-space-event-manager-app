import classNames from "classnames";
import { nairaFromKoboExact } from "./format";
import useFeePreview from "./use-fee-preview";

export type FeeMode = "absorb" | "top";

type FeeModesProps = {
	/** Radio group name, so two sheets never share one. */
	name: string;
	/** Whole naira; 0 while the price is empty. */
	price: number;
	value: FeeMode;
	onChange: (value: FeeMode) => void;
};

/** "Who pays the Blue Space fee?": what guests pay and what the organizer gets for each choice, from the server. */
export default function FeeModes({ name, price, value, onChange }: FeeModesProps) {
	const preview = useFeePreview(price);
	const show = (kobo?: number) => (kobo === undefined ? "—" : nairaFromKoboExact(kobo));
	const modes: { key: FeeMode; title: string; guests: string; you: string }[] = [
		{ key: "absorb", title: "Take it from my price", guests: show(preview?.take_from_price.guests_pay_kobo), you: show(preview?.take_from_price.you_get_kobo) },
		{ key: "top", title: "Add it on top for guests", guests: show(preview?.add_on_top.guests_pay_kobo), you: show(preview?.add_on_top.you_get_kobo) },
	];

	return (
		<fieldset className="grid gap-2">
			<legend className="mb-2 text-[13px] font-semibold text-auth-ink">Who pays the Blue Space fee?</legend>
			<div className="grid gap-2">
				{modes.map((mode) => {
					const checked = mode.key === value;
					return (
						<label
							key={mode.key}
							className={classNames(
								"flex cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-3 transition-[border-color,box-shadow,background-color] duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-auth-link has-[:focus-visible]:ring-offset-2",
								checked
									? "border-primary-500 bg-auth-page shadow-[0_0_0_1px_#29285C]"
									: "border-auth-line bg-white hover:border-auth-field"
							)}
						>
							<input
								type="radio"
								name={name}
								value={mode.key}
								checked={checked}
								onChange={() => onChange(mode.key)}
								className="sr-only"
							/>
							<span
								aria-hidden="true"
								className={classNames(
									"mt-0.5 size-4 shrink-0 rounded-full border bg-white",
									checked ? "border-[5px] border-primary-500" : "border-auth-field"
								)}
							/>
							<span className="grid flex-1 gap-1.5">
								<span className="text-[14px] font-bold text-auth-ink">{mode.title}</span>
								<span className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-auth-muted">
									<span>
										Guests pay <strong className="tabular-nums text-auth-ink">{mode.guests}</strong>
									</span>
									<span>
										You get <strong className="tabular-nums text-auth-ink">{mode.you}</strong>
									</span>
								</span>
							</span>
						</label>
					);
				})}
			</div>
			<p className="text-[12.5px] leading-[1.45] text-auth-muted">The fee is 5% of the price (at most ₦5,000 a ticket) plus card processing.</p>
		</fieldset>
	);
}
