"use client"

import SiteNav from "@/components/layout/site-nav"
import { ExperienceTimeline } from "@/components/experience/experience-timeline"

function Role({
	title,
	company,
	location,
	type,
	summary,
	bullets,
	skills,
}: {
	title: string
	company: string
	location: string
	type: string
	summary: string
	bullets: string[]
	skills: string[]
}) {
	return (
		<div className="max-w-2xl">
			<div className="mb-5">
				<p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400/80">
					{type}
				</p>
				<h4 className="mt-2 text-xl font-medium tracking-tight text-white md:text-2xl">
					{title}
				</h4>
				<p className="mt-1 text-sm text-white/55 md:text-base">
					{company}
					<span className="mx-2 text-white/25">·</span>
					{location}
				</p>
			</div>

			<p className="mb-5 text-sm leading-relaxed text-white/70 md:text-[15px]">
				{summary}
			</p>

			<ul className="mb-6 space-y-2.5">
				{bullets.map((item) => (
					<li
						key={item}
						className="flex gap-3 text-sm leading-relaxed text-white/60 md:text-[15px]"
					>
						<span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
						<span>{item}</span>
					</li>
				))}
			</ul>

			<div className="flex flex-wrap gap-2">
				{skills.map((skill) => (
					<span
						key={skill}
						className="border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50"
					>
						{skill}
					</span>
				))}
			</div>
		</div>
	)
}

export default function ExperiencePage() {
	const data = [
		{
			title: "2024 — Present",
			content: (
				<Role
					title="Graphic Designer"
					company="NewMew"
					location="Kathmandu, Nepal"
					type="Full-time"
					summary="Leading a motion and image practice focused on emotional content across still and moving form — campaigns, identities, and interactive experiences."
					bullets={[
						"Direct end-to-end visual systems for brand films, social motion, and digital installations.",
						"Build 2D/3D pipelines spanning design, animation, and interactive prototyping.",
						"Collaborate with agencies and product teams on launch narratives and art direction.",
						"Ship reusable frame kits, showreels, and experiential web pieces for clients.",
					]}
					skills={[
						"Art Direction",
						"Motion Design",
						"3D",
						"Brand Systems",
						"Creative Leadership",
					]}
				/>
			),
		},
		{
			title: "2023 — 2024",
			content: (
				<Role
					title="Graphic/Motion Designer "
					company="Trucare Enterprises "
					location="Kathmandu, Nepal"
					type="Full-time"
					summary="Owned motion language for product launches and brand films, bridging editorial craft with interactive and spatial work."
					bullets={[
						"Designed and animated hero sequences for major campaign drops and product reveals.",
						"Developed type-driven motion systems used across web, social, and out-of-home.",
						"Partnered with directors and producers from concept boards through final delivery.",
						"Mentored junior designers on timing, composition, and production hygiene.",
					]}
					skills={[
						"After Effects",
						"Cinema 4D",
						"Editorial",
						"Typography",
						"Mentorship",
					]}
				/>
			),
		},
		{
			title: "2022 — 2023",
			content: (
				<Role
					title="Graphic Designer"
					company="Elance Digital Media"
					location="Kathmandu, Nepal"
					type="Full-time"
					summary="Crafted still and moving assets for tech and culture brands — posters, UI motion, and short-form narrative pieces."
					bullets={[
						"Produced social motion packs, launch key visuals, and micro-interactions for product UI.",
						"Supported identity projects with illustration, layout, and motion guidelines.",
						"Ran weekly reviews to keep pacing, lighting, and visual rhythm consistent across deliverables.",
					]}
					skills={[
						"UI Motion",
						"Illustration",
						"Figma",
						"Premiere",
						"Identity",
					]}
				/>
			),
		},
	]

	return (
		<div className="relative min-h-screen bg-[#0c0c0c] text-white">
			<div
				aria-hidden
				className="pointer-events-none fixed inset-0 z-0 opacity-[0.18]"
				style={{
					backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
					backgroundSize: "48px 48px",
				}}
			/>
			<SiteNav />
			<main className="relative z-10 pt-14 md:pt-16">
				<ExperienceTimeline
					data={data}
					heading="Work Experience"
					description="A path through studios and independent practice — from junior design to founding Pirate."
				/>
			</main>
		</div>
	)
}
