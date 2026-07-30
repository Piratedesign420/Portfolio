"use client"

import { useScroll, useTransform, motion } from "motion/react"
import React, { useEffect, useRef, useState } from "react"

interface TimelineEntry {
	title: string
	content: React.ReactNode
}

export function ExperienceTimeline({
	data,
	heading = "Work Experience",
	description = "Roles, studios, and collaborations along the way.",
}: {
	data: TimelineEntry[]
	heading?: string
	description?: string
}) {
	const ref = useRef<HTMLDivElement>(null)
	const containerRef = useRef<HTMLDivElement>(null)
	const [height, setHeight] = useState(0)

	useEffect(() => {
		const el = ref.current
		if (!el) return

		const updateHeight = () => {
			setHeight(el.getBoundingClientRect().height)
		}

		updateHeight()

		const observer = new ResizeObserver(updateHeight)
		observer.observe(el)
		return () => observer.disconnect()
	}, [])

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start 10%", "end 50%"],
	})

	const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height])
	const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1])

	return (
		<div
			className="w-full bg-transparent font-sans md:px-10"
			ref={containerRef}
		>
			<div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20 lg:px-10">
				<p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
					Career
				</p>
				<h2 className="mb-4 max-w-4xl font-serif text-3xl italic tracking-tight text-white md:text-5xl">
					{heading}
				</h2>
				<p className="max-w-md text-sm leading-relaxed text-white/55 md:text-base">
					{description}
				</p>
			</div>

			<div ref={ref} className="relative mx-auto max-w-7xl pb-24">
				{data.map((item, index) => (
					<div
						key={index}
						className="flex justify-start pt-10 md:gap-10 md:pt-28"
					>
						<div className="sticky top-40 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
							<div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c0c0c] md:left-3">
								<div className="h-3 w-3 rounded-full border border-white/25 bg-emerald-400/80" />
							</div>
							<h3 className="hidden font-mono text-sm font-semibold uppercase tracking-[0.12em] text-white/35 md:block md:pl-20 md:text-base lg:text-lg">
								{item.title}
							</h3>
						</div>

						<div className="relative w-full pl-20 pr-4 md:pl-4">
							<h3 className="mb-4 block font-mono text-sm font-semibold uppercase tracking-[0.12em] text-white/40 md:hidden">
								{item.title}
							</h3>
							{item.content}
						</div>
					</div>
				))}
				<div
					style={{ height: height + "px" }}
					className="absolute left-8 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-white/20 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] md:left-8"
				>
					<motion.div
						style={{
							height: heightTransform,
							opacity: opacityTransform,
						}}
						className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-emerald-400 via-teal-300 to-transparent from-[0%] via-[10%]"
					/>
				</div>
			</div>
		</div>
	)
}
