import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
  } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { useTheme } from "../context/ThemeContext";
import "./Layout.css";
import { DefaultMeta } from "~/components/DefaultMeta";
import GoogleAnalytics from "./GoogleAnalytics";
import Notifications from "./Notifications"; // Import the Notifications component
import { OfflineToast } from "./OfflineToast";
import { CHAT_ENABLED } from "~/config/chat";

export function Layout() {
	const { isDarkMode, theme } = useTheme();
	return (
		<html lang="en" className={isDarkMode ? "dark" : ""}>
		<head>
		  <meta charSet="utf-8" />
		  <meta name="viewport" content="width=device-width, initial-scale=1" />
		  <Meta />
		  <DefaultMeta />
		  <Links />
		  <GoogleAnalytics />
		</head>
		<body className={`${theme.background} ${theme.text} transition-colors duration-200 min-h-screen`}>
		<Header />
			<main className="container mx-auto p-4 relative overflow-hidden">
				<div className={`absolute inset-0 ${theme.background} opacity-50 z-0 pixelated-bg`}
						 style={{
							 backgroundImage: 'linear-gradient(to right, transparent 50%, rgba(255,255,255,0.1) 50%)',
							 backgroundSize: '8px 8px',
							 animation: 'pixelate 3s linear infinite'
						 }}>
				</div>
				<div className="relative z-10">
					<Outlet />
					{/* Workout reminders open the chat, so pause them while it is offline */}
					{CHAT_ENABLED && <Notifications />}
				</div>
			</main>
			<Footer />
			{!CHAT_ENABLED && <OfflineToast />}
			<ScrollRestoration />
			<Scripts />
		</body>
	  </html>
	);
}
