export const SERVICE_CATEGORIES = [
	{ slug: "merch", title: "Merch", description: "Apparel, packaging, and product touchpoints." },
	{ slug: "interactive", title: "Interactive", description: "Experiences that move with the user." },
	{ slug: "posters", title: "Posters", description: "Print systems and campaign visuals." },
	{ slug: "web-design", title: "Web Design", description: "Digital interfaces and launch sites." },
	{ slug: "logo", title: "Logo", description: "Marks, wordmarks, and identity systems." },
	{ slug: "animation", title: "Animation", description: "Motion loops and kinetic storytelling." },
	{ slug: "communication", title: "Communication", description: "Brand narratives and editorial pieces." },
	{ slug: "art-direction", title: "Art Direction", description: "Visual leadership across campaigns." },
	{ slug: "product-video", title: "Product Video", description: "Product films and reveal sequences." },
] as const

export type ServiceSlug = (typeof SERVICE_CATEGORIES)[number]["slug"]

export function isServiceSlug(value: string): value is ServiceSlug {
	return SERVICE_CATEGORIES.some((service) => service.slug === value)
}

export function getServiceBySlug(slug: string) {
	return SERVICE_CATEGORIES.find((service) => service.slug === slug)
}

export function titleToSlug(title: string): ServiceSlug | undefined {
	const match = SERVICE_CATEGORIES.find(
		(service) => service.title.toLowerCase() === title.toLowerCase()
	)
	return match?.slug
}
