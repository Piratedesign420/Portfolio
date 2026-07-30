import Link from "next/link"
import { notFound } from "next/navigation"
import SiteNav from "@/components/layout/site-nav"
import { CardsParallax, type CardItem } from "@/components/services/scroll-cards"
import {
	getServiceBySlug,
	isServiceSlug,
	SERVICE_CATEGORIES,
	type ServiceSlug,
} from "@/data/services"
import { getProjectsByCategory } from "@/data/site-images"

const cardPalette = [
	{ color: "#0c0c0c", textColor: "#ffffff" },
	{ color: "#111827", textColor: "#ffffff" },
	{ color: "#f5f5f4", textColor: "#0c0c0c" },
	{ color: "#1a1a1a", textColor: "#e7e5e4" },
]

function toCards(slug: ServiceSlug): CardItem[] {
	return getProjectsByCategory(slug).map((project, index) => {
		const palette = cardPalette[index % cardPalette.length]
		return {
			title: project.title ?? project.alt,
			description:
				project.description ??
				`Selected ${slug.replace(/-/g, " ")} work from the Pirate archive.`,
			tag: project.category,
			src: project.src,
			link: "#",
			color: palette.color,
			textColor: palette.textColor,
		}
	})
}

export function generateStaticParams() {
	return SERVICE_CATEGORIES.map((service) => ({ slug: service.slug }))
}

export default async function ServiceCategoryPage({
	params,
}: {
	params: Promise<{ slug: string }>
}) {
	const { slug } = await params

	if (!isServiceSlug(slug)) {
		notFound()
	}

	const service = getServiceBySlug(slug)
	const items = toCards(slug)

	return (
		<div className="relative min-h-screen bg-[#0c0c0c] text-white">
			<div
				aria-hidden
				className="pointer-events-none fixed inset-0 z-0 opacity-[0.16]"
				style={{
					backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
					backgroundSize: "48px 48px",
				}}
			/>
			<SiteNav />

			<main className="relative z-10">
				<section className="mx-auto flex max-w-4xl flex-col items-start gap-4 px-6 pb-10 pt-28 md:px-10">
					<Link
						href="/services"
						className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white"
					>
						← Services
					</Link>
					<h1 className="font-serif text-4xl italic tracking-tight md:text-6xl">
						{service?.title}
					</h1>
					<p className="max-w-xl text-sm text-white/55 md:text-base">
						{service?.description} Scroll through selected work in this category.
					</p>
				</section>

				{items.length > 0 ? (
					<CardsParallax items={items} />
				) : (
					<p className="px-6 pb-24 font-mono text-xs uppercase tracking-[0.18em] text-white/40 md:px-10">
						No projects tagged for this category yet.
					</p>
				)}
			</main>
		</div>
	)
}
