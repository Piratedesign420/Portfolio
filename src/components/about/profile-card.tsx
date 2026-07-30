"use client"

import type { SVGProps } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { siteImages } from "@/data/site-images"

function GithubIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
			<path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.342-3.369-1.342-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.528 2.341 1.087 2.91.832.092-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.56 9.56 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
		</svg>
	)
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
			<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
		</svg>
	)
}

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
			<path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.75 15.5v-7l6.5 3.5-6.5 3.5Z" />
		</svg>
	)
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
			<path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.554V9h3.565v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
		</svg>
	)
}

const profile = {
	name: "Prajwal Kiran Sunuwar",
	title: "Graphic / Motion Designer",
	description:
		"Expertise in Graphic Designing tool. Skilled in project planning and tracking, Risk Analysis, counter action and Team building, Excellnt Interpersonal skills, outstanding problem solving and decision making skills.",
	imageUrl: siteImages.about.profile,
	githubUrl: "https://github.com/",
	instagramUrl: "https://www.instagram.com/",
	youtubeUrl: "https://www.youtube.com/",
	linkedinUrl: "https://www.linkedin.com/",
}

const socialIcons = [
	{ icon: GithubIcon, url: profile.githubUrl, label: "GitHub" },
	{ icon: InstagramIcon, url: profile.instagramUrl, label: "Instagram" },
	{ icon: YoutubeIcon, url: profile.youtubeUrl, label: "YouTube" },
	{ icon: LinkedinIcon, url: profile.linkedinUrl, label: "LinkedIn" },
]

export interface ProfileCardProps {
	className?: string
}

export function ProfileCard({ className }: ProfileCardProps) {
	return (
		<div className={cn("mx-auto w-full max-w-2xl px-0", className)}>
			<div className="relative hidden items-center md:flex">
				<div className="h-[420px] w-[420px] flex-shrink-0 overflow-hidden rounded-3xl bg-neutral-800 xl:h-[480px] xl:w-[480px]">
					<img
						src={profile.imageUrl}
						alt={profile.name}
						width={480}
						height={480}
						className="h-full w-full object-cover"
						draggable={false}
					/>
				</div>

				<div className="z-10 ml-[-72px] max-w-sm flex-1 rounded-3xl bg-white p-7 shadow-2xl xl:ml-[-80px] xl:max-w-md xl:p-8">
					<div className="mb-5">
						<h2 className="mb-2 text-2xl font-bold text-gray-900">
							{profile.name}
						</h2>
						<p className="text-sm font-medium text-gray-600">{profile.title}</p>
					</div>

					<p className="mb-7 text-base leading-relaxed text-black">
						{profile.description}
					</p>

					<div className="flex space-x-3">
						{socialIcons.map(({ icon: IconComponent, url, label }) => (
							<Link
								key={label}
								href={url || "#"}
								target="_blank"
								rel="noopener noreferrer"
								className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-gray-900 transition-colors hover:scale-105 hover:bg-gray-800"
								aria-label={label}
							>
								<IconComponent className="h-5 w-5 text-white" />
							</Link>
						))}
					</div>
				</div>
			</div>

			<div className="mx-auto max-w-sm bg-transparent text-center md:hidden">
				<div className="mb-6 aspect-square w-full overflow-hidden rounded-3xl bg-neutral-800">
					<img
						src={profile.imageUrl}
						alt={profile.name}
						width={480}
						height={480}
						className="h-full w-full object-cover"
						draggable={false}
					/>
				</div>

				<div className="px-4">
					<h2 className="mb-2 text-xl font-bold text-white">{profile.name}</h2>
					<p className="mb-4 text-sm font-medium text-white/60">{profile.title}</p>
					<p className="mb-6 text-sm leading-relaxed text-white/90">
						{profile.description}
					</p>
					<div className="flex justify-center space-x-4">
						{socialIcons.map(({ icon: IconComponent, url, label }) => (
							<Link
								key={label}
								href={url || "#"}
								target="_blank"
								rel="noopener noreferrer"
								className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-white/90"
								aria-label={label}
							>
								<IconComponent className="h-5 w-5 text-gray-900" />
							</Link>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
