import classNames from "classnames";

const initials = (name: string) =>
	name
		.split(/\s+/)
		.filter(Boolean)
		.slice(0, 2)
		.map((part) => part[0]?.toUpperCase())
		.join("") || "?";

export default function Avatar({ name, dashed }: { name: string; dashed?: boolean }) {
	return (
		<span
			aria-hidden="true"
			className={classNames(
				"grid size-9 shrink-0 place-items-center rounded-full text-[12px] font-bold",
				dashed ? "border border-dashed border-auth-field text-auth-muted" : "bg-auth-info-soft text-primary-500"
			)}
		>
			{initials(name)}
		</span>
	);
}
