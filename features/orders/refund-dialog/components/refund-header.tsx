import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

export default function RefundHeader({ title, subtitle, busy }: { title: string; subtitle: string; busy: boolean }) {
	return (
		<div className="flex items-start gap-3">
			<div className="min-w-0 flex-1">
				<DialogPrimitive.Title className="text-[20px] font-bold leading-[1.3]">{title}</DialogPrimitive.Title>
				<p className="mt-1 text-[14px] text-auth-muted">{subtitle}</p>
			</div>
			<DialogPrimitive.Close aria-label="Close" disabled={busy} className="-mr-2 -mt-1 grid size-10 shrink-0 place-items-center rounded-lg text-auth-ink hover:bg-auth-page">
				<X aria-hidden="true" className="size-5" />
			</DialogPrimitive.Close>
		</div>
	);
}
