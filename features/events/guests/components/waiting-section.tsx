"use client";
import classNames from "classnames";
import { formatCount } from "@/features/home/dashboard/format";
import { Guest } from "@/types/guests.types";
import WaitingRow from "./waiting-row";

type WaitingSectionProps = {
	waiting: Guest[];
	count: number;
	busy: string | null;
	onApprove: (guest: Guest) => void;
	onDecline: (guest: Guest) => void;
};

/** Everyone who asked to join and is waiting for an answer, oldest first. */
export default function WaitingSection({ waiting, count, busy, onApprove, onDecline }: WaitingSectionProps) {
	const anyone = waiting.length > 0;
	return (
		<section aria-labelledby="waiting" className={classNames("rounded-[14px]", anyone ? "border border-auth-line bg-white" : "border border-dashed border-auth-field bg-auth-page")}>
			{anyone ? (
				<>
					<div className="grid gap-1 px-5 pb-3 pt-4">
						<h3 id="waiting" className="text-[16px] font-bold text-auth-ink">
							Waiting for you <span className="font-medium text-auth-muted">{formatCount(count)}</span>
						</h3>
						<p className="text-[13px] text-auth-muted">
							They asked to join from the Blue Space app. Approving invites them: they get their own code by email. Declining lets them know.
						</p>
					</div>
					<ul className="divide-y divide-auth-line border-t border-auth-line">
						{waiting.map((guest) => (
							<WaitingRow key={guest.id} guest={guest} busy={busy === guest.id} onApprove={onApprove} onDecline={onDecline} />
						))}
					</ul>
				</>
			) : (
				<div className="grid gap-1 px-5 py-4">
					<h3 id="waiting" className="text-[14px] font-bold text-auth-ink">
						No one is waiting
					</h3>
					<p className="text-[13px] text-auth-muted">When someone asks to join from the Blue Space app, they show up here.</p>
				</div>
			)}
		</section>
	);
}
