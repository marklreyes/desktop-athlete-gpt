import { useEffect, useState } from "react";
import { Toast } from "./Toast";
import { CHAT_OFFLINE_MESSAGE, SUPPORT_LINK } from "~/config/chat";

const STORAGE_KEY = "offlineToastClosed";

export function OfflineToast() {
	// Start hidden so it doesn't flash for visitors who already closed it
	const [showToast, setShowToast] = useState(false);

	useEffect(() => {
		setShowToast(sessionStorage.getItem(STORAGE_KEY) !== "true");
	}, []);

	return (
		<Toast
			showToast={showToast}
			setShowToast={setShowToast}
			message={CHAT_OFFLINE_MESSAGE}
			link={SUPPORT_LINK}
			storageKey={STORAGE_KEY}
			position="bottom"
		/>
	);
}
