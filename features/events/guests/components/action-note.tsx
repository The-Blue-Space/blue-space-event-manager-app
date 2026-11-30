import { Check } from "lucide-react";

/** The line that says what the last action did. */
export default function ActionNote({ text }: { text: string }) {
	if (!text) return null;
	return (
		<p role="status" className="flex w-fit items-center gap-2 rounded-lg bg-auth-success-soft px-3.5 py-2.5 text-[14px] font-semibold text-auth-success">
			<Check aria-hidden="true" className="size-4" />
			{text}
		</p>
	);
}
