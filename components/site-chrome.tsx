"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppointmentExperience } from "@/components/appointment-experience";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";

export function SiteChrome({ children }: { children: ReactNode }) {
	const pathname = usePathname();

	if (pathname === "/checklab") return children;

	return (
		<SmoothScroll>
			<SiteHeader />
			{children}
			<SiteFooter />
			<AppointmentExperience />
		</SmoothScroll>
	);
}
