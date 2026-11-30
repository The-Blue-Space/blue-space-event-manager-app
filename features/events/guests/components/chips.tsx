"use client";
import classNames from "classnames";
import { formatCount } from "@/features/home/dashboard/format";

export default function Chips<T extends string>({ items, value, onChange }: { items: { id: T; label: string; count: number }[]; value: T; onChange: (id: T) => void }) {
	return (
		<div role="radiogroup" aria-label="Show" className="flex gap-2 overflow-x-auto pb-0.5">
			{items.map((item) => {
				const selected = item.id === value;
				return (
					<button
						key={item.id}
						type="button"
						role="radio"
						aria-checked={selected}
						onClick={() => onChange(item.id)}
						className={classNames(
							"inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-bold transition-colors duration-150",
							selected ? "border-primary-500 bg-primary-500 text-white" : "border-auth-line bg-white text-auth-ink hover:border-auth-field"
						)}
					>
						{item.label}
						<span className={selected ? "font-semibold text-white/75" : "font-semibold text-auth-muted"}>{formatCount(item.count)}</span>
					</button>
				);
			})}
		</div>
	);
}
