export default function AbsorbedNote({ text }: { text: string }) {
	if (!text) return null;
	return <p className="-mt-1 text-[13px] leading-normal text-auth-muted">{text}</p>;
}
