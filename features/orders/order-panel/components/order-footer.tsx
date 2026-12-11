/** "Order 7Q3K91 · Payment reference T839201477" */
export default function OrderFooter({ code, reference, paid }: { code: string; reference: string; paid: boolean }) {
	return (
		<p className="break-all text-[12.5px] text-auth-muted">
			Order {code}
			{paid && ` · Payment reference ${reference}`}
		</p>
	);
}
