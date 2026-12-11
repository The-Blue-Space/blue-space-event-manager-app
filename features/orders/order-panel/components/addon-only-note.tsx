/** Under an add-on bought without a ticket. */
export default function AddonOnlyNote({ name }: { name: string }) {
	return (
		<p className="-mt-2.5 text-[13px] leading-normal text-auth-muted">
			Buying only an add-on doesn’t put someone on the guest list. {name} collects it at the door with this code, and it doesn’t get them in.
		</p>
	);
}
