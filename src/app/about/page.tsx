"use client"

import { useRef } from "react"
import {
	motion,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react"
import WorkMarquee from "@/components/about/work-marquee"
import { ProfileCard } from "@/components/about/profile-card"
import { ConsultButton } from "@/components/about/consult-button"
import SiteNav from "@/components/layout/site-nav"
import { siteImages } from "@/data/site-images"

const path =
	"M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5"

const imgs = siteImages.about.marquee
const bioIcons = siteImages.about.bioIcons

function InlineIcon({
	src,
	alt,
	className,
}: {
	src: string
	alt: string
	className?: string
}) {
	return (
		<img
			src={src}
			alt={alt}
			draggable={false}
			className={`mx-1 inline-block h-7 w-7 translate-y-[-2px] rounded-md object-cover align-middle shadow-sm md:h-8 md:w-8 ${className ?? ""}`}
		/>
	)
}

export default function AboutPage() {
	const pageRef = useRef<HTMLDivElement>(null)
	const heroRef = useRef<HTMLElement>(null)
	const marqueeRef = useRef<HTMLElement>(null)

	const { scrollYProgress: pageProgress } = useScroll({
		target: pageRef,
		offset: ["start start", "end end"],
	})

	const { scrollYProgress: heroProgress } = useScroll({
		target: heroRef,
		offset: ["start start", "end start"],
	})

	const { scrollYProgress: marqueeProgress } = useScroll({
		target: marqueeRef,
		offset: ["start end", "start center"],
	})

	const smoothHero = useSpring(heroProgress, { stiffness: 90, damping: 28 })
	const smoothMarquee = useSpring(marqueeProgress, {
		stiffness: 90,
		damping: 28,
	})

	const heroOpacity = useTransform(smoothHero, [0, 0.55, 0.9], [1, 0.55, 0])
	const heroScale = useTransform(smoothHero, [0, 1], [1, 0.92])
	const heroY = useTransform(smoothHero, [0, 1], ["0%", "-12%"])
	const heroBlur = useTransform(smoothHero, [0, 0.7, 1], [0, 2, 10])
	const heroFilter = useTransform(heroBlur, (v) => `blur(${v}px)`)

	const marqueeOpacity = useTransform(smoothMarquee, [0, 0.35, 1], [0, 0.5, 1])
	const marqueeScale = useTransform(smoothMarquee, [0, 1], [1.08, 1])
	const marqueeY = useTransform(smoothMarquee, [0, 1], ["18%", "0%"])

	const veilOpacity = useTransform(
		pageProgress,
		[0.28, 0.42, 0.55],
		[0, 0.55, 0]
	)

	return (
		<div ref={pageRef} className="relative bg-[#0c0c0c] text-white">
			<div
				aria-hidden
				className="pointer-events-none fixed inset-0 z-0 opacity-[0.22]"
				style={{
					backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
					backgroundSize: "48px 48px",
				}}
			/>

			<motion.div
				aria-hidden
				style={{ opacity: veilOpacity }}
				className="pointer-events-none fixed inset-0 z-40 bg-[#0c0c0c]"
			/>

			<SiteNav />

			<ConsultButton
				buttonSize={200}
				imageSize={120}
				imageSrc={siteImages.about.consultAvatar}
				revolvingText="GET IN TOUCH - LET'S TALK - FREE CONSULT - "
				revolvingSpeed={8}
				popupHeading="Schedule a Call"
				popupDescription="Discuss your project with our team"
				ctaButtonText="Book Now"
				email="hello@pirate.studio"
				phone="+1 (310) 555-0148"
				ctaButtonAction={() => {
					window.location.href = "/booking"
				}}
			/>

			<section
				ref={heroRef}
				className="relative z-10 flex min-h-screen items-center justify-center px-6 pb-24 pt-24 md:px-10"
			>
				<motion.div
					style={{
						opacity: heroOpacity,
						scale: heroScale,
						y: heroY,
						filter: heroFilter,
					}}
					className="relative flex w-full max-w-6xl flex-col items-center gap-10 will-change-transform lg:flex-row lg:items-center lg:gap-6 xl:gap-10"
				>
					<div className="w-full shrink-0 lg:w-auto">
						<ProfileCard />
					</div>

					<p className="relative mx-auto max-w-xl text-center text-[17px] leading-[1.75] tracking-[-0.01em] text-white md:text-[20px] md:leading-[1.7] lg:mx-0 lg:max-w-lg lg:flex-1 lg:text-left xl:max-w-xl xl:text-[22px]">
						I&apos;m <span className="font-medium">Prajwal</span>
						{", "}
						<InlineIcon src={bioIcons[0]} alt="" />{" "}
						a graphic designer and motion-led studio working across still and
						moving form.{" "}
						<InlineIcon src={bioIcons[1]} alt="" />{" "}
						From identity and layout to motion, we move shapes, type, and sound
						to create emotional content.{" "}
						<InlineIcon src={bioIcons[2]} alt="" />{" "}
						Always playing with rhythm, light, and visual{" "}
						<InlineIcon src={bioIcons[3]} alt="" />{" "}
						narrative on a 2D and/or 3D canvas. Clean at times,{" "}
						<InlineIcon src={bioIcons[4]} alt="" className="grayscale" />{" "}
						<span className="text-white/65">experimental at others.</span>
					</p>
				</motion.div>
			</section>

			<section
				ref={marqueeRef}
				className="relative z-10 h-dvh w-dvw overflow-hidden bg-[#0c0c0c]"
			>
				<motion.div
					style={{
						opacity: marqueeOpacity,
						scale: marqueeScale,
						y: marqueeY,
					}}
					className="absolute inset-0 will-change-transform"
				>
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 opacity-[0.18]"
						style={{
							backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
							backgroundSize: "48px 48px",
						}}
					/>
					<WorkMarquee
						path={path}
						viewBox="0 0 996 330"
						baseVelocity={8}
						slowdownOnHover={true}
						draggable={true}
						repeat={2}
						dragSensitivity={0.1}
						className="h-full w-full scale-105"
						responsive
						grabCursor
					>
						{imgs.map((img, i) => (
							<a
								key={i}
								href={img.link}
								target="_blank"
								rel="noopener noreferrer"
								className="block h-full w-14 duration-300 ease-in-out hover:scale-150"
								onPointerDown={(e) => e.stopPropagation()}
							>
								<img
									src={img.src}
									alt={`Work ${i + 1}`}
									className="h-full w-full object-cover"
									draggable={false}
								/>
							</a>
						))}
					</WorkMarquee>
				</motion.div>
			</section>
		</div>
	)
}
