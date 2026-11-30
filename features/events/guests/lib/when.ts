const TIME_ZONE = "Africa/Lagos";
const shortDay = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: TIME_ZONE });
const clock = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });

/** "Today, 9:12 AM", "Yesterday" or "Tue 10 Nov", on Lagos dates. */
export function when(iso: string) {
	const date = new Date(iso);
	const days = Math.round((Date.parse(dayKey.format(new Date())) - Date.parse(dayKey.format(date))) / 86_400_000);
	if (days === 0) return `Today, ${clock.format(date)}`;
	if (days === 1) return "Yesterday";
	return shortDay.format(date).replace(",", "");
}
