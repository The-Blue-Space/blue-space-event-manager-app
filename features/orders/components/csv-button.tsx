"use client";
import { Download } from "lucide-react";
import { outlineButton } from "@/features/events/guests/lib/buttons";

export default function CsvButton({ busy, onClick }: { busy: boolean; onClick: () => void }) {
	return (
		<button type="button" onClick={onClick} disabled={busy} aria-busy={busy} className={outlineButton}>
			<Download aria-hidden="true" className="size-4" />
			{busy ? "Downloading…" : "Download CSV"}
		</button>
	);
}
