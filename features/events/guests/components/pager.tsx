"use client";
import { formatCount } from "@/features/home/dashboard/format";

export default function Pager({ page, limit, total, noun, onPage }: { page: number; limit: number; total: number; noun: string; onPage: (page: number) => void }) {
	if (total <= limit) return null;
	const first = (page - 1) * limit + 1;
	const last = Math.min(total, page * limit);
	const button =
		"h-10 rounded-lg border border-auth-field bg-white px-3.5 text-[14px] font-semibold text-auth-ink transition-colors duration-150 hover:border-auth-field-hover disabled:cursor-not-allowed disabled:border-auth-line disabled:text-[#8E8DB0]";
	return (
		<nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-3">
			<p className="text-[13px] text-auth-muted">
				Showing {formatCount(first)} to {formatCount(last)} of {formatCount(total)} {noun}
			</p>
			<div className="flex gap-2">
				<button type="button" className={button} disabled={page <= 1} onClick={() => onPage(page - 1)}>
					Previous
				</button>
				<button type="button" className={button} disabled={last >= total} onClick={() => onPage(page + 1)}>
					Next
				</button>
			</div>
		</nav>
	);
}
