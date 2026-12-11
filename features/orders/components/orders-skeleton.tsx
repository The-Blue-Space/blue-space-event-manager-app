import { Skeleton } from "@/components/ui/skeleton";

export default function OrdersSkeleton() {
	return (
		<div className="grid gap-px overflow-hidden rounded-[14px] border border-auth-line" aria-hidden="true">
			{[0, 1, 2, 3, 4].map((row) => (
				<div key={row} className="flex items-center gap-3 bg-white px-4 py-3.5">
					<Skeleton className="size-9 rounded-full" />
					<div className="grid flex-1 gap-2">
						<Skeleton className="h-4 w-48 max-w-full" />
						<Skeleton className="h-3.5 w-72 max-w-full" />
					</div>
				</div>
			))}
		</div>
	);
}
