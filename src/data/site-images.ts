import type { ServiceSlug } from "@/data/services"

export type ProjectImage = {
	id: number
	src: string
	alt: string
	category: ServiceSlug
	title?: string
	description?: string
}

export const siteImages = {
	brand: {
		logo: "/brand/logo.svg",
		favicon: "/brand/favicon.png",
	},

	home: {
		backgroundVideo: "/videos/home/hero-background.mp4",
		gallery: [
			{ src: "/images/home/01.jpg", alt: "Mountain landscape" },
			{ src: "/images/home/02.jpg", alt: "Forest sunlight" },
			{ src: "/images/home/03.jpg", alt: "Path through trees" },
			{ src: "/images/home/04.jpg", alt: "Foggy hills" },
			{ src: "/images/home/05.jpg", alt: "Green valley" },
			{ src: "/images/home/06.jpg", alt: "Lake reflection" },
			{ src: "/images/home/07.jpg", alt: "Alpine lake" },
			{ src: "/images/home/08.jpg", alt: "Snow peaks" },
		],
	},

	about: {
		profile: "/images/about/profile.jpg",
		consultAvatar: "/images/about/consult-avatar.jpg",
		bioIcons: [
			"/images/about/bio-01.jpg",
			"/images/about/bio-02.jpg",
			"/images/about/bio-03.jpg",
			"/images/about/bio-04.jpg",
			"/images/about/bio-05.jpg",
		],
		marquee: [
			{ src: "/images/about/marquee-01.jpg", link: "#" },
			{ src: "/images/about/marquee-02.jpg", link: "#" },
			{ src: "/images/about/marquee-03.jpg", link: "#" },
			{ src: "/images/about/marquee-04.jpg", link: "#" },
			{ src: "/images/about/marquee-05.jpg", link: "#" },
			{ src: "/images/about/marquee-06.jpg", link: "#" },
			{ src: "/images/about/marquee-07.jpg", link: "#" },
			{ src: "/images/about/marquee-08.jpg", link: "#" },
			{ src: "/images/about/marquee-09.jpg", link: "#" },
			{ src: "/images/about/marquee-10.jpg", link: "#" },
			{ src: "/images/about/marquee-11.jpg", link: "#" },
			{ src: "/images/about/marquee-12.jpg", link: "#" },
			{ src: "/images/about/marquee-13.jpg", link: "#" },
		],
	},

	projects: {
		gallery: [
			{
				id: 1,
				src: "/images/projects/01.jpg",
				alt: "Project 01",
				category: "logo",
				title: "Northmark",
				description: "Wordmark and identity system for a studio launch.",
			},
			{
				id: 2,
				src: "/images/projects/02.jpg",
				alt: "Project 02",
				category: "merch",
				title: "Field Kit",
				description: "Apparel and packaging for a seasonal drop.",
			},
			{
				id: 3,
				src: "/images/projects/03.jpg",
				alt: "Project 03",
				category: "interactive",
				title: "Signal Room",
				description: "Interactive gallery experience for a brand event.",
			},
			{
				id: 4,
				src: "/images/projects/04.jpg",
				alt: "Project 04",
				category: "posters",
				title: "Night Route",
				description: "Poster series for a late-night cultural program.",
			},
			{
				id: 5,
				src: "/images/projects/05.jpg",
				alt: "Project 05",
				category: "web-design",
				title: "Launch Surface",
				description: "Product site frames and digital art direction.",
			},
			{
				id: 6,
				src: "/images/projects/06.jpg",
				alt: "Project 06",
				category: "animation",
				title: "Pulse Loop",
				description: "Motion system for social and out-of-home.",
			},
			{
				id: 7,
				src: "/images/projects/07.jpg",
				alt: "Project 07",
				category: "communication",
				title: "Brief Notes",
				description: "Editorial visuals for a campaign narrative.",
			},
			{
				id: 8,
				src: "/images/projects/08.jpg",
				alt: "Project 08",
				category: "art-direction",
				title: "Stage Light",
				description: "Art direction across still and moving deliverables.",
			},
			{
				id: 9,
				src: "/images/projects/09.jpg",
				alt: "Project 09",
				category: "product-video",
				title: "Reveal Cut",
				description: "Product film frames and kinetic titles.",
			},
			{
				id: 10,
				src: "/images/projects/10.jpg",
				alt: "Project 10",
				category: "logo",
				title: "Harbor Seal",
				description: "Secondary mark exploration for retail.",
			},
			{
				id: 11,
				src: "/images/projects/11.jpg",
				alt: "Project 11",
				category: "logo",
				title: "Mono Lockup",
				description: "Monochrome logo lockups and usage board.",
			},
			{
				id: 12,
				src: "/images/projects/12.jpg",
				alt: "Project 12",
				category: "merch",
				title: "Soft Goods",
				description: "Merch graphics for capsule collections.",
			},
			{
				id: 13,
				src: "/images/projects/02.jpg",
				alt: "Project 02b",
				category: "interactive",
				title: "Touch Grid",
				description: "Interactive module studies for exhibit walls.",
			},
			{
				id: 14,
				src: "/images/projects/08.jpg",
				alt: "Project 08b",
				category: "posters",
				title: "Type Wall",
				description: "Large-format poster type experiments.",
			},
			{
				id: 15,
				src: "/images/projects/04.jpg",
				alt: "Project 04b",
				category: "web-design",
				title: "Scroll Frames",
				description: "Web hero sequences and responsive layouts.",
			},
			{
				id: 16,
				src: "/images/projects/04.jpg",
				alt: "Project 04c",
				category: "animation",
				title: "Ease Study",
				description: "Timing and easing explorations for launch motion.",
			},
			{
				id: 17,
				src: "/images/projects/06.jpg",
				alt: "Project 06b",
				category: "communication",
				title: "Voice Deck",
				description: "Visual language for brand communication kits.",
			},
			{
				id: 18,
				src: "/images/projects/12.jpg",
				alt: "Project 12b",
				category: "art-direction",
				title: "Palette Board",
				description: "Color and material direction for campaign sets.",
			},
			{
				id: 19,
				src: "/images/projects/11.jpg",
				alt: "Project 11b",
				category: "product-video",
				title: "Detail Pass",
				description: "Close-up product storytelling frames.",
			},
			{
				id: 20,
				src: "/images/projects/10.jpg",
				alt: "Project 10b",
				category: "logo",
				title: "Stamp Set",
				description: "Stamp and badge variations for identity kits.",
			},
		] satisfies ProjectImage[],
	},

	services: {
		frames: [
			{
				id: 1,
				title: "Merch",
				slug: "merch",
				image: "/images/services/01.jpg",
				defaultPos: { x: 0, y: 0, w: 4, h: 4 },
			},
			{
				id: 2,
				title: "Interactive",
				slug: "interactive",
				image: "/images/services/02.jpg",
				defaultPos: { x: 4, y: 0, w: 4, h: 4 },
			},
			{
				id: 3,
				title: "Posters",
				slug: "posters",
				image: "/images/services/03.jpg",
				defaultPos: { x: 8, y: 0, w: 4, h: 4 },
			},
			{
				id: 4,
				title: "Web Design",
				slug: "web-design",
				image: "/images/services/04.jpg",
				defaultPos: { x: 0, y: 4, w: 4, h: 4 },
			},
			{
				id: 5,
				title: "Logo",
				slug: "logo",
				image: "/images/services/05.jpg",
				defaultPos: { x: 4, y: 4, w: 4, h: 4 },
			},
			{
				id: 6,
				title: "Animation",
				slug: "animation",
				image: "/images/services/06.jpg",
				defaultPos: { x: 8, y: 4, w: 4, h: 4 },
			},
			{
				id: 7,
				title: "Communication",
				slug: "communication",
				image: "/images/services/07.jpg",
				defaultPos: { x: 0, y: 8, w: 4, h: 4 },
			},
			{
				id: 8,
				title: "Art Direction",
				slug: "art-direction",
				image: "/images/services/08.jpg",
				defaultPos: { x: 4, y: 8, w: 4, h: 4 },
			},
			{
				id: 9,
				title: "Product Video",
				slug: "product-video",
				image: "/images/services/09.jpg",
				defaultPos: { x: 8, y: 8, w: 4, h: 4 },
			},
		],
	},
} as const

export function getProjectsByCategory(category: ServiceSlug): ProjectImage[] {
	return siteImages.projects.gallery.filter(
		(project) => project.category === category
	)
}
