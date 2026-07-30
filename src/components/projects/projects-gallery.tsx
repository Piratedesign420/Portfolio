"use client"

import React, {
	Children,
	createContext,
	useCallback,
	useContext,
	useEffect,
	useRef,
	type HTMLAttributes,
	type ReactNode,
} from "react"
import { cn } from "@/lib/utils"

type Variant = "default" | "masonry"

interface DragContextValue {
	variant: Variant
	wasClick: () => boolean
}

const DragContext = createContext<DragContextValue>({
	variant: "default",
	wasClick: () => true,
})

const DRAG_THRESHOLD = 6

const GAP_Y = 140
const GAP_X = 80
const PAD_Y = GAP_Y / 2
const PAD_X = GAP_X / 2
const COLUMN_COUNT = 5
const COLUMN_OFFSETS = [70, 0, 110, 40, 90]

interface DraggableContainerProps extends HTMLAttributes<HTMLDivElement> {
	children: ReactNode
	variant?: Variant
}

export function DraggableContainer({
	children,
	variant = "default",
	className,
	...props
}: DraggableContainerProps) {
	const containerRef = useRef<HTMLDivElement>(null)
	const contentRef = useRef<HTMLDivElement>(null)
	const tileRef = useRef<HTMLDivElement>(null)

	const pos = useRef({ x: 0, y: 0 })
	const vel = useRef({ x: 0, y: 0 })
	const dragStart = useRef({ x: 0, y: 0, px: 0, py: 0 })
	const lastPointer = useRef({ x: 0, y: 0, t: 0 })
	const isDragging = useRef(false)
	const hasDragged = useRef(false)
	const tileSize = useRef({ w: 1, h: 1 })
	const rafRef = useRef<number>(0)

	const wasClick = useCallback(() => !hasDragged.current, [])

	const applyTransform = useCallback(() => {
		const el = contentRef.current
		if (!el) return

		const { w, h } = tileSize.current
		if (w <= 1 || h <= 1) return

		pos.current.x = ((pos.current.x % w) + w) % w
		pos.current.y = ((pos.current.y % h) + h) % h
		el.style.transform = `translate3d(${pos.current.x - w}px, ${pos.current.y - h}px, 0)`
	}, [])

	const measure = useCallback(() => {
		const tile = tileRef.current
		if (!tile) return

		const w = Math.round(tile.getBoundingClientRect().width)
		const h = Math.round(tile.getBoundingClientRect().height)
		if (w <= 0 || h <= 0) return

		tileSize.current = { w, h }

		contentRef.current
			?.querySelectorAll<HTMLElement>("[data-tile]")
			.forEach((node) => {
				const col = Number(node.dataset.col)
				const row = Number(node.dataset.row)
				node.style.width = `${w}px`
				node.style.height = `${h}px`
				node.style.left = `${col * w}px`
				node.style.top = `${row * h}px`
			})

		applyTransform()
	}, [applyTransform])

	useEffect(() => {
		measure()
		const ro = new ResizeObserver(() => measure())
		if (tileRef.current) ro.observe(tileRef.current)

		const imgs = Array.from(tileRef.current?.querySelectorAll("img") ?? [])
		const onLoad = () => measure()
		imgs.forEach((img) => {
			if (!img.complete) img.addEventListener("load", onLoad)
		})

		window.addEventListener("resize", measure)
		const t = window.setTimeout(measure, 150)

		return () => {
			ro.disconnect()
			window.removeEventListener("resize", measure)
			imgs.forEach((img) => img.removeEventListener("load", onLoad))
			window.clearTimeout(t)
		}
	}, [measure])

	useEffect(() => {
		const tick = () => {
			if (!isDragging.current && (vel.current.x !== 0 || vel.current.y !== 0)) {
				pos.current.x += vel.current.x
				pos.current.y += vel.current.y
				vel.current.x *= 0.94
				vel.current.y *= 0.94
				if (Math.abs(vel.current.x) < 0.04) vel.current.x = 0
				if (Math.abs(vel.current.y) < 0.04) vel.current.y = 0
				applyTransform()
			}
			rafRef.current = requestAnimationFrame(tick)
		}
		rafRef.current = requestAnimationFrame(tick)
		return () => cancelAnimationFrame(rafRef.current)
	}, [applyTransform])

	useEffect(() => {
		const container = containerRef.current
		if (!container) return

		const onWheel = (e: WheelEvent) => {
			e.preventDefault()
			pos.current.x -= e.deltaX
			pos.current.y -= e.deltaY
			vel.current.x = 0
			vel.current.y = 0
			applyTransform()
		}

		container.addEventListener("wheel", onWheel, { passive: false })
		return () => container.removeEventListener("wheel", onWheel)
	}, [applyTransform])

	const onPointerDown = (e: React.PointerEvent) => {
		isDragging.current = true
		hasDragged.current = false
		vel.current = { x: 0, y: 0 }
		dragStart.current = {
			x: e.clientX,
			y: e.clientY,
			px: pos.current.x,
			py: pos.current.y,
		}
		lastPointer.current = { x: e.clientX, y: e.clientY, t: performance.now() }
		window.getSelection()?.removeAllRanges()
		containerRef.current?.setPointerCapture(e.pointerId)
	}

	const onPointerMove = (e: React.PointerEvent) => {
		if (!isDragging.current) return

		const dx = e.clientX - dragStart.current.x
		const dy = e.clientY - dragStart.current.y
		if (
			!hasDragged.current &&
			(Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD)
		) {
			hasDragged.current = true
			window.getSelection()?.removeAllRanges()
			if (document.activeElement instanceof HTMLElement) {
				document.activeElement.blur()
			}
		}

		if (hasDragged.current) {
			e.preventDefault()
		}

		const now = performance.now()
		pos.current.x = dragStart.current.px + dx
		pos.current.y = dragStart.current.py + dy

		const dt = Math.max(now - lastPointer.current.t, 1)
		vel.current.x = ((e.clientX - lastPointer.current.x) / dt) * 16
		vel.current.y = ((e.clientY - lastPointer.current.y) / dt) * 16
		lastPointer.current = { x: e.clientX, y: e.clientY, t: now }
		applyTransform()
	}

	const onPointerUp = () => {
		isDragging.current = false
	}

	const tiles = Array.from({ length: 9 }, (_, i) => ({
		col: i % 3,
		row: Math.floor(i / 3),
		key: i,
	}))

	return (
		<DragContext.Provider value={{ variant, wasClick }}>
			<div
				ref={containerRef}
				className={cn(
					"relative h-screen w-screen cursor-grab overflow-hidden bg-[#121212] active:cursor-grabbing",
					"select-none [-webkit-user-select:none] [-webkit-touch-callout:none]",
					className
				)}
				style={{ touchAction: "none", userSelect: "none" }}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={onPointerUp}
				onPointerCancel={onPointerUp}
				{...props}
			>
				<div
					ref={contentRef}
					className="absolute top-0 left-0 will-change-transform"
				>
					{tiles.map(({ col, row, key }) => (
						<div
							key={key}
							ref={key === 4 ? tileRef : undefined}
							data-tile
							data-col={col}
							data-row={row}
							className="absolute top-0 left-0"
						>
							{children}
						</div>
					))}
				</div>
			</div>
		</DragContext.Provider>
	)
}

interface GridBodyProps extends HTMLAttributes<HTMLDivElement> {
	children: ReactNode
}

export function GridBody({ children, className, ...props }: GridBodyProps) {
	const { variant } = useContext(DragContext)

	if (variant === "masonry") {
		const items = Children.toArray(children)
		const columns: ReactNode[][] = Array.from(
			{ length: COLUMN_COUNT },
			() => []
		)
		items.forEach((child, index) => {
			columns[index % COLUMN_COUNT].push(child)
		})

		return (
			<div
				className={cn("flex w-max", className)}
				style={{
					gap: GAP_X,
					paddingLeft: PAD_X,
					paddingRight: PAD_X,
					paddingTop: 0,
					paddingBottom: 0,
				}}
				{...props}
			>
				{columns.map((colItems, colIndex) => {
					const offset = Math.min(
						COLUMN_OFFSETS[colIndex % COLUMN_OFFSETS.length] ?? 0,
						GAP_Y
					)
					return (
						<div
							key={colIndex}
							className="flex flex-col"
							style={{
								paddingTop: offset,
								paddingBottom: GAP_Y - offset,
								gap: GAP_Y,
							}}
						>
							{colItems}
						</div>
					)
				})}
			</div>
		)
	}

	return (
		<div
			className={cn("grid w-max grid-cols-3", className)}
			style={{
				rowGap: GAP_Y,
				columnGap: GAP_X,
				paddingTop: PAD_Y,
				paddingBottom: PAD_Y,
				paddingLeft: PAD_X,
				paddingRight: PAD_X,
			}}
			{...props}
		>
			{children}
		</div>
	)
}

interface GridItemProps extends HTMLAttributes<HTMLButtonElement> {
	children: ReactNode
	href?: string
}

export function GridItem({
	children,
	className,
	href,
	onClick,
	...props
}: GridItemProps) {
	const { wasClick } = useContext(DragContext)

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		if (!wasClick()) {
			e.preventDefault()
			e.stopPropagation()
			return
		}
		onClick?.(e)
		if (href) {
			window.open(href, "_blank", "noopener,noreferrer")
		}
	}

	return (
		<button
			type="button"
			tabIndex={-1}
			draggable={false}
			className={cn(
				"group relative w-44 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-neutral-900 md:w-52",
				"select-none [-webkit-user-select:none] [-webkit-user-drag:none]",
				"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40",
				className
			)}
			onClick={handleClick}
			onDragStart={(e) => e.preventDefault()}
			{...props}
		>
			{children}
		</button>
	)
}
