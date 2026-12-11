"use client";
import * as DialogPrimitive from "@radix-ui/react-dialog";

export default function RefundActions({ label, busy, disabled, onConfirm }: { label: string; busy: boolean; disabled: boolean; onConfirm: () => void }) {
	return (
		<div className="flex justify-end gap-3">
			<DialogPrimitive.Close disabled={busy} className="h-11 rounded-lg px-4 text-[15px] font-semibold text-auth-muted transition-colors duration-150 hover:bg-auth-page hover:text-auth-ink disabled:opacity-60">
				Cancel
			</DialogPrimitive.Close>
			<button
				type="button"
				onClick={onConfirm}
				disabled={busy || disabled}
				aria-busy={busy}
				className="h-11 rounded-lg bg-auth-error px-5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-auth-error-ink disabled:cursor-not-allowed disabled:opacity-60"
			>
				{busy ? "Refunding…" : label}
			</button>
		</div>
	);
}
