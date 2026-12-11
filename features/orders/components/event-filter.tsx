"use client";
import SelectField, { SelectFieldOption } from "@/components/app/select-field";

/** All events, or one of them. */
export default function EventFilter({ value, options, onChange }: { value: string; options: SelectFieldOption[]; onChange: (value: string) => void }) {
	return (
		<div className="w-full sm:w-[260px] [&_button]:h-10 [&_button]:text-[14px] [&_button]:font-semibold">
			<label htmlFor="orders-event" className="sr-only">
				Event
			</label>
			<SelectField id="orders-event" value={value || "all"} options={[{ value: "all", label: "All events" }, ...options]} onChange={onChange} placeholder="All events" />
		</div>
	);
}
