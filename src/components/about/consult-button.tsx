"use client"

import { useId, useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Mail, Phone, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ConsultButtonProps {
	buttonSize?: number
	imageSize?: number
	imageSrc?: string
	imageAlt?: string
	revolvingText?: string
	revolvingSpeed?: number
	popupHeading?: string
	popupDescription?: string
	popupBadgeText?: string
	ctaButtonText?: string
	ctaButtonAction?: () => void
	email?: string
	phone?: string
	position?: {
		bottom?: string
		right?: string
		left?: string
		top?: string
	}
}

export function ConsultButton({
	buttonSize,
	imageSize,
	imageSrc = "/images/about/consult-avatar.jpg",
	imageAlt = "Consultant",
	revolvingText = "FREE 30 MINUTES - CONSULT - ",
	revolvingSpeed = 10,
	popupHeading = "30-minutes call",
	popupDescription = "This will be a brief, free call to discuss your project and determine if we're a good fit.",
	popupBadgeText = "Free",
	ctaButtonText = "Book a call",
	ctaButtonAction = () => {},
	email = "hello@pirate.studio",
	phone = "+1 (310) 555-0148",
	position = { bottom: "2rem", right: "2rem" },
}: ConsultButtonProps) {
	const [isOpen, setIsOpen] = useState(false)
	const [showMessage, setShowMessage] = useState(false)
	const [name, setName] = useState("")
	const [message, setMessage] = useState("")
	const pathId = useId().replace(/:/g, "")

	const lgButtonSize = buttonSize || 160
	const smButtonSize = buttonSize ? buttonSize * 0.8 : 128
	const lgImageSize = imageSize || 96
	const smImageSize = imageSize ? imageSize * 0.833 : 80

	const handleClose = () => {
		setIsOpen(false)
		setShowMessage(false)
	}

	const handleSendMessage = (e: FormEvent) => {
		e.preventDefault()
		const subject = encodeURIComponent(`Message from ${name || "Pirate site"}`)
		const body = encodeURIComponent(
			`Name: ${name || "—"}\n\n${message || "—"}`
		)
		window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
	}

	return (
		<>
			<AnimatePresence>
				{isOpen ? (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
						onClick={handleClose}
					/>
				) : null}
			</AnimatePresence>

			<AnimatePresence>
				{isOpen ? (
					<motion.div
						initial={{ opacity: 0, scale: 0.8, y: 20 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.8, y: 20 }}
						className="fixed bottom-40 right-8 z-[70] max-h-[min(80vh,640px)] w-[calc(100vw-4rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl lg:bottom-48 lg:p-10"
					>
						<button
							type="button"
							onClick={handleClose}
							aria-label="Close"
							className="absolute -top-12 right-0 text-white transition-colors hover:text-white/70"
						>
							<svg
								width="40"
								height="40"
								viewBox="0 0 40 40"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<line x1="10" y1="10" x2="30" y2="30" />
								<line x1="30" y1="10" x2="10" y2="30" />
							</svg>
						</button>

						<div className="space-y-6">
							<div className="flex items-start justify-between gap-4">
								<h3 className="font-serif text-4xl font-bold leading-tight text-black italic lg:text-5xl">
									{popupHeading}
								</h3>
								<span className="shrink-0 rounded-full border-2 border-black px-4 py-2 font-serif text-sm font-medium text-black">
									{popupBadgeText}
								</span>
							</div>

							<p className="text-base leading-relaxed text-gray-600 lg:text-lg">
								{popupDescription}
							</p>

							
							<div className="space-y-3 border-y border-black/10 py-4">
								<a
									href={`mailto:${email}`}
									className="flex items-center gap-3 text-sm text-black transition-opacity hover:opacity-70"
								>
									<span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5">
										<Mail className="h-4 w-4" />
									</span>
									<span>
										<span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-black/40">
											Email
										</span>
										{email}
									</span>
								</a>
								<a
									href={`tel:${phone.replace(/[^\d+]/g, "")}`}
									className="flex items-center gap-3 text-sm text-black transition-opacity hover:opacity-70"
								>
									<span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5">
										<Phone className="h-4 w-4" />
									</span>
									<span>
										<span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-black/40">
											Phone
										</span>
										{phone}
									</span>
								</a>
								<div className="flex items-center gap-3 text-sm text-black">
									<span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5">
										<MessageSquare className="h-4 w-4" />
									</span>
									<span className="min-w-0 flex-1">
										<span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-black/40">
											Message
										</span>
										<button
											type="button"
											onClick={() => setShowMessage((v) => !v)}
											className="mt-1.5 inline-flex items-center justify-center rounded-full border-2 border-black bg-black px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-black"
										>
											{showMessage ? "Hide form" : "Send a message"}
										</button>
									</span>
								</div>
							</div>

							<AnimatePresence initial={false}>
								{showMessage ? (
									<motion.form
										initial={{ opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: "auto" }}
										exit={{ opacity: 0, height: 0 }}
										onSubmit={handleSendMessage}
										className="space-y-3 overflow-hidden"
									>
										<input
											type="text"
											value={name}
											onChange={(e) => setName(e.target.value)}
											placeholder="Your name"
											className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-black outline-none placeholder:text-black/35 focus:border-black/40"
										/>
										<textarea
											value={message}
											onChange={(e) => setMessage(e.target.value)}
											placeholder="Tell us about your project..."
											rows={3}
											required
											className="w-full resize-none rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-black outline-none placeholder:text-black/35 focus:border-black/40"
										/>
										<Button
											type="submit"
											className="w-full rounded-full bg-neutral-900 px-8 py-4 text-base font-medium text-white hover:bg-black"
										>
											Send message
										</Button>
									</motion.form>
								) : null}
							</AnimatePresence>

							{!showMessage ? (
								<Button
									className="w-full rounded-full bg-black px-8 py-4 text-base font-medium text-white hover:bg-gray-900"
									onClick={ctaButtonAction}
								>
									{ctaButtonText}
								</Button>
							) : null}
						</div>
					</motion.div>
				) : null}
			</AnimatePresence>

			<div className="fixed z-[70]" style={position}>
				<motion.div
					className="floating-consult-btn relative cursor-pointer group"
					style={{
						width: `${smButtonSize}px`,
						height: `${smButtonSize}px`,
					}}
					whileHover={{ scale: 1.05 }}
					transition={{ duration: 0.3 }}
					onClick={() => setIsOpen((open) => !open)}
					role="button"
					tabIndex={0}
					aria-label={ctaButtonText}
					onKeyDown={(e) => {
						if (e.key === "Enter" || e.key === " ") {
							e.preventDefault()
							setIsOpen((open) => !open)
						}
					}}
				>
					<motion.div
						className="absolute inset-0"
						animate={{ rotate: 360 }}
						transition={{
							duration: revolvingSpeed,
							repeat: Infinity,
							ease: "linear",
						}}
					>
						<svg viewBox="0 0 200 200" className="h-full w-full">
							<defs>
								<path
									id={pathId}
									d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
								/>
							</defs>
							<text className="fill-white/70 text-[20.4px] font-medium uppercase tracking-wider">
								<textPath href={`#${pathId}`} startOffset="0%">
									{revolvingText}
								</textPath>
							</text>
						</svg>
					</motion.div>

					<div className="absolute inset-0 flex items-center justify-center">
						<div
							className="floating-consult-avatar overflow-hidden rounded-full bg-neutral-900 shadow-lg transition-shadow group-hover:shadow-xl"
							style={{
								width: `${smImageSize}px`,
								height: `${smImageSize}px`,
							}}
						>
							<img
								src={imageSrc}
								alt={imageAlt}
								className="h-full w-full object-cover"
								draggable={false}
							/>
						</div>
					</div>
				</motion.div>

				<style>{`
          @media (min-width: 1024px) {
            .floating-consult-btn {
              width: ${lgButtonSize}px !important;
              height: ${lgButtonSize}px !important;
            }
            .floating-consult-avatar {
              width: ${lgImageSize}px !important;
              height: ${lgImageSize}px !important;
            }
          }
        `}</style>
			</div>
		</>
	)
}
