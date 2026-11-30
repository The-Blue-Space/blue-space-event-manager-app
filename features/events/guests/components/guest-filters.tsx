"use client";
import { GuestFilter } from "@/types/guests.types";
import Chips from "./chips";
import SearchBox from "./search-box";

type GuestFiltersProps = {
	counts: Record<GuestFilter, number>;
	ticketed: boolean;
	value: GuestFilter;
	search: string;
	onChange: (filter: GuestFilter) => void;
	onSearch: (search: string) => void;
};

function chipsFor(counts: Record<GuestFilter, number>, ticketed: boolean, value: GuestFilter) {
	const chip = (id: GuestFilter, label: string) => ({ id, label, count: counts[id] });
	const blocked = counts.blocked || value === "blocked" ? [chip("blocked", "Blocked")] : [];
	if (ticketed) {
		return [
			chip("all", "All"),
			...(counts.declined ? [chip("declined", "Declined")] : []),
			...(counts.removed ? [chip("removed", "Removed")] : []),
			...blocked,
		];
	}
	return [
		chip("all", "All"),
		chip("going", "Going"),
		chip("invited", "Invited"),
		chip("cant_go", "Can’t go"),
		chip("declined", "Declined"),
		chip("removed", "Removed"),
		...blocked,
	];
}

/** Which part of the list to show, and the search. */
export default function GuestFilters({ counts, ticketed, value, search, onChange, onSearch }: GuestFiltersProps) {
	const chips = chipsFor(counts, ticketed, value);
	return (
		<div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
			{chips.length > 1 ? <Chips items={chips} value={value} onChange={onChange} /> : <span />}
			<SearchBox value={search} onChange={onSearch} label="Search guests" />
		</div>
	);
}
