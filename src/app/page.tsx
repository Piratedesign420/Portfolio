"use client"

import HeroGallery from "@/components/home/hero-gallery"
import SiteNav from "@/components/layout/site-nav"
import { siteImages } from "@/data/site-images"

export default function HomePage() {
	return (
		<main className="relative h-full min-h-screen w-full bg-black">
			<video
				aria-hidden
				className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
				src={siteImages.home.backgroundVideo}
				autoPlay
				muted
				loop
				playsInline
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 z-0 bg-black/25"
			/>

			<SiteNav />
			<HeroGallery
				images={[...siteImages.home.gallery]}
				speed={1.2}
				zSpacing={3}
				visibleCount={12}
				falloff={{ near: 0.8, far: 14 }}
				className="relative z-10 h-screen w-full overflow-hidden bg-transparent"
			/>
			<div className="pointer-events-none fixed inset-0 z-10 flex h-screen items-center justify-center px-3 text-center text-white mix-blend-exclusion">
				<h1 className="font-serif text-4xl tracking-tight md:text-7xl">
					<span className="italic">Pirate</span>
				</h1>
			</div>
		</main>
	)
}
