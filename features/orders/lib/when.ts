import { when } from "@/features/events/guests/lib/when";
import { dayLabel, dayOf, timeLabel } from "@/features/events/manage-event/tabs/basic-info/lagos-time";

export { when };

/** "9:41 PM" */
export const clock = (iso: string) => timeLabel(new Date(iso).getTime());

/** "Sat 12 Dec" */
export const day = (iso: string) => dayLabel(dayOf(new Date(iso).getTime()));

/** "Today, 9:14 PM", "Yesterday, 9:14 PM" or "Sat 12 Dec, 9:14 PM", on Lagos dates. */
export function stamp(iso: string) {
	const ms = new Date(iso).getTime();
	const days = dayOf(Date.now()) - dayOf(ms);
	const date = days === 0 ? "Today" : days === 1 ? "Yesterday" : dayLabel(dayOf(ms));
	return `${date}, ${timeLabel(ms)}`;
}
