"use client"

import {
	GridBody,
	DraggableContainer,
	GridItem,
} from "@/components/projects/projects-gallery"
import SiteNav from "@/components/layout/site-nav"
import { getServiceBySlug } from "@/data/services"
import { siteImages } from "@/data/site-images"

const CARD = "h-72 md:h-80"

export default function ProjectsPage() {
	return (
		<div className="relative h-screen w-screen overflow-hidden bg-[#121212]">
			<SiteNav />
			<DraggableContainer variant="masonry">
				<GridBody>
					{siteImages.projects.gallery.map((image) => {
						const category =
							getServiceBySlug(image.category)?.title ?? image.category

						return (
							<GridItem
								key={image.id}
								className={CARD}
								href={image.src}
								aria-label={`${image.alt} — ${category}`}
							>
								<img
									src={image.src}
									alt={image.alt}
									className="pointer-events-none absolute inset-0 h-full w-full select-none rounded-lg object-cover transition duration-300 group-hover:scale-[1.03] group-hover:brightness-50 [-webkit-user-drag:none]"
									draggable={false}
								/>
								<span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
									<span className="font-serif text-sm tracking-tight text-white italic md:text-base">
										{category}
									</span>
								</span>
							</GridItem>
						)
					})}
				</GridBody>
			</DraggableContainer>
		</div>
	)
}
