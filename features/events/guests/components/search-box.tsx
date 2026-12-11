"use client";
import * as React from "react";
import { Search, X } from "lucide-react";

export default function SearchBox({ value, onChange, label, placeholder = "Search by name or username" }: { value: string; onChange: (value: string) => void; label: string; placeholder?: string }) {
	const [draft, setDraft] = React.useState(value);
	React.useEffect(() => setDraft(value), [value]);
	React.useEffect(() => {
		if (draft.trim() === value.trim()) return;
		const timer = window.setTimeout(() => onChange(draft), 300);
		return () => window.clearTimeout(timer);
	}, [draft, value, onChange]);
	return (
		<div className="relative w-full sm:max-w-[320px]">
			<Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-auth-muted" />
			<input
				type="search"
				aria-label={label}
				placeholder={placeholder}
				value={draft}
				onChange={(e) => setDraft(e.target.value)}
				className="h-10 w-full rounded-lg border border-auth-field bg-white pl-10 pr-10 text-[14px] font-medium text-auth-ink placeholder:text-auth-placeholder hover:border-auth-field-hover focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/15 [&::-webkit-search-cancel-button]:hidden"
			/>
			{draft && (
				<button
					type="button"
					aria-label="Clear search"
					onClick={() => {
						setDraft("");
						onChange("");
					}}
					className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-auth-muted hover:text-auth-ink"
				>
					<X aria-hidden="true" className="size-4" />
				</button>
			)}
		</div>
	);
}
