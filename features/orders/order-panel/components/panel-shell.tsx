"use client";
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

type PanelShellProps = { open: boolean; onClose: () => void; title: string; pill?: React.ReactNode; children: React.ReactNode };

/** The panel on the right that shows one order: a title with its pill, Close, and the order below. */
export default function PanelShell({ open, onClose, title, pill, children }: PanelShellProps) {
	return (
		<DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
			<DialogPrimitive.Portal>
				<DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[rgba(25,24,55,0.32)] data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:animate-none" />
				<DialogPrimitive.Content
					aria-describedby={undefined}
					className="fixed inset-y-0 right-0 z-50 flex w-[500px] max-w-full flex-col bg-white font-manrope text-auth-ink shadow-[-24px_0_48px_-24px_rgba(25,24,55,0.35)] duration-200 ease-out data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right focus:outline-none motion-reduce:animate-none"
				>
					<header className="flex items-center gap-2.5 border-b border-auth-line py-4 pl-6 pr-4">
						<DialogPrimitive.Title className="text-[18px] font-bold">{title}</DialogPrimitive.Title>
						{pill}
						<span className="flex-1" />
						<DialogPrimitive.Close aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-lg text-auth-ink hover:bg-auth-page">
							<X aria-hidden="true" className="size-5" />
						</DialogPrimitive.Close>
					</header>
					<div className="flex min-h-0 flex-1 flex-col gap-[22px] overflow-y-auto px-6 pb-7 pt-5">{children}</div>
				</DialogPrimitive.Content>
			</DialogPrimitive.Portal>
		</DialogPrimitive.Root>
	);
}
