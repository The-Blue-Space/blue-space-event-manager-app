import classNames from "classnames";
import { UserPlus } from "lucide-react";
import { primaryButton } from "../lib/buttons";

const TILES = [false, true, false, true, "lit", true, false, true, false] as const;

/** Before anyone is on the list: what inviting does, and the button to start. */
export default function InviteEmpty({ onInvite }: { onInvite: () => void }) {
	return (
		<section aria-labelledby="invite-empty" className="flex flex-wrap items-center gap-x-8 gap-y-6 rounded-2xl border border-dashed border-auth-field bg-auth-page p-6 sm:p-8">
			<span aria-hidden="true" className="grid w-[132px] shrink-0 grid-cols-3 gap-1.5">
				{TILES.map((tile, index) => (
					<span key={index} className={classNames("aspect-square rounded-lg", tile === "lit" ? "bg-accent-1000" : tile ? "bg-auth-line" : "bg-auth-info-soft")} />
				))}
			</span>
			<div className="grid min-w-0 flex-[1_1_360px] justify-items-start gap-2">
				<h2 id="invite-empty" className="text-[18px] font-bold text-auth-ink">
					Invite your guests
				</h2>
				<p className="max-w-[60ch] text-[15px] leading-normal text-auth-muted">
					Find each guest by their email or Blue Space username. They get an email with the event details and their own code to get in.
				</p>
				<p className="max-w-[60ch] text-[15px] leading-normal text-auth-muted">People can also ask to join from the app. They wait here until you approve them.</p>
				<button type="button" onClick={onInvite} className={classNames(primaryButton, "mt-2")}>
					<UserPlus aria-hidden="true" className="size-4" />
					Invite guests
				</button>
			</div>
		</section>
	);
}
