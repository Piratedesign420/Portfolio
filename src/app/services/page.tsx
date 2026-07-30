"use client"

import { ServicesGrid } from "@/components/services/services-grid"
import SiteNav from "@/components/layout/site-nav"
import { siteImages } from "@/data/site-images"

const frames = siteImages.services.frames.map((frame) => ({
	...frame,
	mediaSize: 0.2,
	isHovered: false,
}))

export default function ServicesPage() {
	return (
		<div className="relative h-screen w-screen overflow-hidden bg-black">
			<SiteNav />
			<div className="flex h-full items-center justify-center px-6 pt-14 md:px-10 md:pt-16">
				<div className="aspect-square w-full max-h-[78vh] max-w-[min(90vw,78vh)]">
					<ServicesGrid
						frames={frames}
						className="h-full w-full"
						hoverSize={6}
						gapSize={1}
					/>
				</div>
			</div>
		</div>
	)
}
