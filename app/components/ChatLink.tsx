import type { ReactNode } from "react";
import { Link } from "react-router";
import { CHAT_ENABLED } from "~/config/chat";

interface ChatLinkProps {
	className: string;
	onClick: () => void;
	children: ReactNode;
}

// Links to the chat, or renders a disabled button while the chat is offline.
export function ChatLink({ className, onClick, children }: ChatLinkProps) {
	if (CHAT_ENABLED) {
		return (
			<Link to="/chat" onClick={onClick} className={className}>
				{children}
			</Link>
		);
	}

	// Drop the hover/active press effects so the button doesn't look clickable
	const staticClassName = className
		.split(/\s+/)
		.filter((name) => !/^(hover|active):/.test(name))
		.join(" ");

	return (
		<button
			type="button"
			disabled
			title="Chat is currently offline"
			className={`${staticClassName} opacity-50 cursor-not-allowed`}
		>
			{children}
		</button>
	);
}
