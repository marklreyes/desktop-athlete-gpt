export interface ToastProps {
	role?: string;
	"aria-live"?: string;
	showToast: boolean;
	setShowToast: (show: boolean) => void;
	message: string;
	storageKey?: string; // sessionStorage key that remembers the dismissal
	position?: "middle" | "bottom";
	link?: {
		to: string;
		text: string;
	};
}
