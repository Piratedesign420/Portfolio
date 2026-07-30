"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export interface Frame {
	id: number
	image?: string
	title: string
	slug?: string
	defaultPos: { x: number; y: number; w: number; h: number }
	mediaSize: number
	isHovered: boolean
	corner?: string
}

interface ServicesGridProps {
	frames: Frame[]
	className?: string
	hoverSize?: number
	gapSize?: number
}

interface FrameComponentProps {
	image?: string
	title: string
	width: number
	height: number
	isHovered: boolean
	mediaSize: number
}

function FrameComponent({
	image,
	title,
	width,
	height,
	isHovered,
	mediaSize,
}: FrameComponentProps) {
	const mediaStyle = {
		width: `${(1 + mediaSize) * 100}%`,
		height: `${(1 + mediaSize) * 100}%`,
		transform: "translate(-50%, -50%)",
		objectFit: "cover" as const,
	}

	return (
		<div
			className="absolute overflow-hidden bg-black"
			style={{
				width,
				height,
				zIndex: isHovered ? 10 : 1,
			}}
		>
			<div
				className={cn(
					"absolute inset-0 flex items-center justify-center overflow-hidden"
				)}
			>
				{image ? (
					<img
						key={image}
						src={image}
						alt=""
						aria-hidden
						draggable={false}
						className={cn(
							"absolute left-1/2 top-1/2 max-w-none transition-opacity duration-300",
							isHovered ? "opacity-100" : "opacity-0"
						)}
						style={mediaStyle}
					/>
				) : null}

				<span
					className={cn(
						"relative z-10 px-2 text-center font-serif text-sm tracking-tight text-white italic transition-opacity duration-300 md:text-base",
						isHovered ? "opacity-0" : "opacity-100"
					)}
				>
					{title}
				</span>
			</div>
		</div>
	)
}

function getSizeDistribution(
	hoveredIndex: number | null,
	hoverSize: number,
	divisions: number,
	totalSize: number
) {
	if (hoveredIndex === null) {
		return Array.from({ length: divisions }, () => totalSize / divisions)
	}

	const remaining = totalSize - hoverSize
	const otherSize = remaining / (divisions - 1)

	return Array.from({ length: divisions }, (_, i) =>
		i === hoveredIndex ? hoverSize : otherSize
	)
}

export function ServicesGrid({
	frames: initialFrames,
	className,
	hoverSize = 6,
	gapSize = 4,
}: ServicesGridProps) {
	const router = useRouter()
	const [hovered, setHovered] = useState<{ row: number; col: number } | null>(
		null
	)
	const containerRef = useRef<HTMLDivElement>(null)
	const [size, setSize] = useState({ width: 0, height: 0 })

	const rows = 3
	const cols = 3
	const gridSize = 12

	useEffect(() => {
		const updateSize = () => {
			if (!containerRef.current) return
			const { width, height } = containerRef.current.getBoundingClientRect()
			setSize({ width, height })
		}

		updateSize()
		window.addEventListener("resize", updateSize)
		return () => window.removeEventListener("resize", updateSize)
	}, [])

	const rowSizes = getSizeDistribution(
		hovered?.row ?? null,
		hoverSize,
		rows,
		gridSize
	)
	const colSizes = getSizeDistribution(
		hovered?.col ?? null,
		hoverSize,
		cols,
		gridSize
	)

	const gapX = gapSize
	const gapY = gapSize
	const totalGapX = gapX * (cols - 1)
	const totalGapY = gapY * (rows - 1)
	const unitWidth = size.width > 0 ? (size.width - totalGapX) / gridSize : 0
	const unitHeight = size.height > 0 ? (size.height - totalGapY) / gridSize : 0

	const getFrameGeometry = (row: number, col: number) => {
		const x =
			colSizes.slice(0, col).reduce((sum, s) => sum + s, 0) * unitWidth +
			col * gapX
		const y =
			rowSizes.slice(0, row).reduce((sum, s) => sum + s, 0) * unitHeight +
			row * gapY
		const width = colSizes[col] * unitWidth
		const height = rowSizes[row] * unitHeight
		return { x, y, width, height }
	}

	return (
		<div
			ref={containerRef}
			className={cn("relative h-full w-full bg-neutral-800", className)}
		>
			{initialFrames.map((frame, index) => {
				const row = Math.floor(index / cols)
				const col = index % cols
				const { x, y, width, height } = getFrameGeometry(row, col)
				const isHovered = hovered?.row === row && hovered?.col === col

				return (
					<motion.div
						key={frame.id}
						role={frame.slug ? "link" : undefined}
						tabIndex={frame.slug ? 0 : undefined}
						aria-label={frame.slug ? `Open ${frame.title} work` : undefined}
						className="absolute cursor-pointer"
						animate={{
							left: x,
							top: y,
							width,
							height,
						}}
						transition={{
							type: "spring",
							stiffness: 300,
							damping: 30,
						}}
						onMouseEnter={() => setHovered({ row, col })}
						onMouseLeave={() => setHovered(null)}
						onClick={() => {
							if (frame.slug) router.push(`/services/${frame.slug}`)
						}}
						onKeyDown={(event) => {
							if (!frame.slug) return
							if (event.key === "Enter" || event.key === " ") {
								event.preventDefault()
								router.push(`/services/${frame.slug}`)
							}
						}}
					>
						<FrameComponent
							image={frame.image}
							title={frame.title}
							width={width}
							height={height}
							isHovered={isHovered}
							mediaSize={frame.mediaSize}
						/>
					</motion.div>
				)
			})}
		</div>
	)
}
