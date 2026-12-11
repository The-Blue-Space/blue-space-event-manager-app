"use client";
import classNames from "classnames";
import * as React from "react";
import { RefundMode } from "../use-refund";

type Choice = { value: RefundMode; title: string; detail: string };

/** "Both tickets" or "Choose tickets", with the picker under the second. */
export default function RefundChoice({ choices, value, onChange, children }: { choices: Choice[]; value: RefundMode; onChange: (value: RefundMode) => void; children?: React.ReactNode }) {
	return (
		<fieldset className="grid gap-2">
			<legend className="mb-2 text-[13px] font-semibold">What to refund</legend>
			{choices.map((choice) => {
				const checked = choice.value === value;
				return (
					<div
						key={choice.value}
						className={classNames(
							"grid gap-3 rounded-xl border px-4 py-3.5 transition-[border-color,background-color] duration-150",
							checked ? "border-primary-500 bg-auth-page" : "border-auth-line bg-white hover:border-auth-field"
						)}
					>
						<label className="flex cursor-pointer items-start gap-3 has-[:focus-visible]:rounded-md has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-auth-link">
							<input type="radio" name="refund-what" checked={checked} onChange={() => onChange(choice.value)} className="sr-only" />
							<span aria-hidden="true" className={classNames("mt-0.5 size-4 shrink-0 rounded-full border bg-white", checked ? "border-[5px] border-primary-500" : "border-auth-field")} />
							<span className="grid gap-0.5">
								<span className="text-[14px] font-bold">{choice.title}</span>
								<span className="text-[13px] text-auth-muted">{choice.detail}</span>
							</span>
						</label>
						{checked && choice.value === "some" && children}
					</div>
				);
			})}
		</fieldset>
	);
}
