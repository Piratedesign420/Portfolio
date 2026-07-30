"use client"

import type { FC } from "react"

export interface CardItem {
	title: string
	description: string
	tag: string
	src: string
	link: string
	color: string
	textColor: string
}

interface CardProps {
	title: string
	description: string
	color: string
	textColor: string
	src: string
	i: number
}

function Card({ title, description, color, textColor, i, src }: CardProps) {
	return (
		<div className="sticky top-0 flex h-screen items-center justify-center px-4 md:p-0">
			<div
				className="relative mx-auto flex h-[300px] w-full max-w-[700px] flex-col items-center justify-center px-10 py-12 shadow-md md:h-[400px] md:w-[600px] md:px-12"
				style={{
					backgroundColor: color,
					top: `${i * 12}px`,
				}}
			>
				<div className="absolute inset-0 z-0">
					<img
						className="h-full w-full object-cover"
						src={src}
						alt=""
						draggable={false}
					/>
					<div className="absolute inset-0 bg-black/45" />
				</div>
				<span className="relative z-10 mt-5 text-5xl font-bold md:text-7xl">
					<span
						className="relative z-10 font-serif text-5xl font-black tracking-tight italic md:text-7xl"
						style={{ color: textColor }}
					>
						{title}
					</span>
				</span>
				<div
					className="relative z-10 mt-2 mb-0 text-center text-lg font-medium tracking-wide lowercase md:text-2xl"
					style={{ lineHeight: 1.4, color: textColor }}
				>
					{description}
				</div>
			</div>
		</div>
	)
}

interface CardsParallaxProps {
	items: CardItem[]
}

export const CardsParallax: FC<CardsParallaxProps> = ({ items }) => {
	return (
		<div className="min-h-screen">
			{items.map((project, i) => (
				<Card key={`p_${i}`} {...project} i={i} />
			))}
		</div>
	)
}
