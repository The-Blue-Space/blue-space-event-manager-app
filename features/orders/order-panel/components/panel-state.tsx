import { Skeleton } from "@/components/ui/skeleton";
import { outlineButton } from "@/features/events/guests/lib/buttons";

/** While the order loads, or when it couldn't. */
export default function PanelState({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
	if (failed) {
		return (
			<div role="alert" className="grid justify-items-start gap-3">
				<p className="text-[14px] text-auth-muted">We couldn’t load this order. This is usually temporary.</p>
				<button type="button" onClick={onRetry} className={outlineButton}>
					Try again
				</button>
			</div>
		);
	}
	return (
		<div className="grid gap-5" aria-hidden="true">
			<div className="flex items-center gap-3">
				<Skeleton className="size-9 rounded-full" />
				<div className="grid flex-1 gap-2">
					<Skeleton className="h-4 w-40" />
					<Skeleton className="h-3.5 w-64" />
				</div>
			</div>
			<Skeleton className="h-32 w-full rounded-xl" />
			<Skeleton className="h-40 w-full rounded-xl" />
		</div>
	);
}
