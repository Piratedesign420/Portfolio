'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { siteImages } from '@/data/site-images';

const NAV_LINKS = [
	{ label: 'About', href: '/about' },
	{ label: 'Services', href: '/services' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Experience', href: '/experience' },
] as const;

export default function SiteNav() {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<header className="fixed inset-x-0 top-0 z-50">
			<nav
				aria-label="Primary"
				className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:h-28 md:px-8"
			>
				<a
					href="/"
					className="relative block shrink-0"
					aria-label="Pirate home"
				>
					<Image
						src={siteImages.brand.logo}
						alt="Pirate"
						width={150}
						height={150}
						className="h-[4.5rem] w-[4.5rem] object-contain brightness-0 invert md:h-28 md:w-28"
						priority
					/>
				</a>

				<button
					type="button"
					aria-expanded={open}
					aria-controls="side-nav"
					aria-label={open ? 'Close menu' : 'Open menu'}
					className="inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-white/80"
					onClick={() => setOpen((prev) => !prev)}
				>
					{open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
				</button>
			</nav>

			<AnimatePresence>
				{open ? (
					<>
						<motion.button
							type="button"
							aria-label="Close menu"
							className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.25 }}
							onClick={() => setOpen(false)}
						/>
						<motion.aside
							id="side-nav"
							role="dialog"
							aria-modal="true"
							aria-label="Site navigation"
							className="fixed top-0 right-0 z-[70] flex h-full w-[min(100vw,20rem)] flex-col border-l border-white/10 bg-[#0a0a0a] shadow-2xl md:w-80"
							initial={{ x: '100%' }}
							animate={{ x: 0 }}
							exit={{ x: '100%' }}
							transition={{ type: 'spring', stiffness: 380, damping: 36 }}
						>
							<div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
								<span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
									Menu
								</span>
								<button
									type="button"
									aria-label="Close menu"
									className="inline-flex h-9 w-9 items-center justify-center text-white/70 transition-colors hover:text-white"
									onClick={() => setOpen(false)}
								>
									<X size={20} strokeWidth={1.5} />
								</button>
							</div>
							<ul className="flex flex-col gap-2 px-6 py-8">
								{NAV_LINKS.map((link, index) => (
									<motion.li
										key={link.href}
										initial={{ opacity: 0, x: 16 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: 0.05 + index * 0.05 }}
									>
										<a
											href={link.href}
											className="block border-b border-white/5 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-white"
											onClick={() => setOpen(false)}
										>
											{link.label}
										</a>
									</motion.li>
								))}
							</ul>
						</motion.aside>
					</>
				) : null}
			</AnimatePresence>
		</header>
	);
}
