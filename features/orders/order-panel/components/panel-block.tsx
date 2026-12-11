import * as React from "react";

/** A titled part of the order panel: "Money", "Refunds", "History". */
export default function PanelBlock({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<section className="grid gap-2">
			<h3 className="text-[13px] font-bold text-auth-muted">{title}</h3>
			{children}
		</section>
	);
}
