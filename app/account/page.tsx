"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type SectionKey = "overview" | "profile" | "security" | "subscriptions" | "billing" | "notifications";

const sections: Record<
	SectionKey,
	{ title: string; items: { label: string; description: string }[] }
> = {
	overview: {
		title: "Overview",
		items: [
			{ label: "Membership", description: "Free plan. Upgrade for unlimited access." },
			{ label: "Email", description: "you@example.com" },
			{ label: "Last login", description: "About 2 hours ago from Windows" },
		],
	},
	profile: {
		title: "Profile",
		items: [
			{ label: "Name", description: "Jane Doe" },
			{ label: "Username", description: "janedoe" },
			{ label: "Location", description: "New York, NY" },
		],
	},
	security: {
		title: "Security",
		items: [
			{ label: "Password", description: "Last changed 90 days ago" },
			{ label: "Two‑factor auth", description: "Disabled" },
			{ label: "Active sessions", description: "2 devices" },
		],
	},
	subscriptions: {
		title: "Subscriptions",
		items: [
			{ label: "News", description: "Following 8 topics" },
			{ label: "Games", description: "Free tier" },
			{ label: "Daily briefing", description: "Enabled" },
		],
	},
	billing: {
		title: "Billing",
		items: [
			{ label: "Payment method", description: "Visa •••• 4242" },
			{ label: "Next charge", description: "—" },
			{ label: "Invoices", description: "No invoices yet" },
		],
	},
	notifications: {
		title: "Notifications",
		items: [
			{ label: "Email alerts", description: "Breaking news, Morning digest" },
			{ label: "Marketing", description: "Opted out" },
			{ label: "In‑app", description: "Enabled" },
		],
	},
};

const sidebar: { key: SectionKey; label: string }[] = [
	{ key: "overview", label: "Overview" },
	{ key: "profile", label: "Profile" },
	{ key: "security", label: "Security" },
	{ key: "subscriptions", label: "Subscriptions" },
	{ key: "billing", label: "Billing" },
	{ key: "notifications", label: "Notifications" },
];

export default function AccountPage() {
	const [selected, setSelected] = useState<SectionKey>("overview");
	const active = sections[selected];

	return (
		<main className="mx-auto max-w-[1100px] px-4">
			<header className="mb-8">
				<div className="relative">
					<h1 className="text-center font-serif text-5xl md:text-6xl tracking-tight">
						The New York Times
					</h1>
				</div>
				<div className="mt-3 flex justify-center gap-4 text-xs uppercase tracking-wider">
					<p className="text-neutral-600">Account</p>
				</div>
				<div className="border-t border-black" />
				<div className="border-t border-black mt-1" />
			</header>

			<section className="grid grid-cols-1 gap-8 md:grid-cols-4">
				<aside className="md:col-span-1">
					<div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-1">
						{sidebar.map((s) => (
							<Button
								key={s.key}
								variant={selected === s.key ? "default" : "ghost"}
								className={`justify-start w-full md:w-auto md:min-w-[180px] !rounded-sm ${
									selected === s.key ? "bg-black text-white hover:bg-black/90" : ""
								}`}
								onClick={() => setSelected(s.key)}
								size="sm"
							>
								{s.label}
							</Button>
						))}
					</div>
				</aside>

				<div className="md:col-span-3">
					<h2 className="font-serif text-2xl">{active.title}</h2>
					<div className="mt-4 border-t border-black">
						{active.items.map((item, idx) => (
							<div
								key={idx}
								className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-6 py-4 border-b border-black/30"
							>
								<p className="font-semibold">{item.label}</p>
								<p className="md:col-span-2 text-neutral-700">{item.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}