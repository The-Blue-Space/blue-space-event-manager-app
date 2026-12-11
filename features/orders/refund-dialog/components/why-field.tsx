"use client";
import Field, { controlProps } from "@/components/app/field";
import SelectField from "@/components/app/select-field";
import { RefundWhy } from "@/types/manager-orders.types";

const WHY: { value: RefundWhy; label: string }[] = [
	{ value: "guest_asked", label: "They asked me" },
	{ value: "event_cancelled", label: "The event is cancelled" },
	{ value: "other", label: "Something else" },
];

export default function WhyField({ value, onChange }: { value: RefundWhy; onChange: (value: RefundWhy) => void }) {
	return (
		<Field id="refund-why" label="Why">
			<SelectField {...controlProps("refund-why", {})} value={value} options={WHY} onChange={(next) => onChange(next as RefundWhy)} placeholder="Pick a reason" />
		</Field>
	);
}
