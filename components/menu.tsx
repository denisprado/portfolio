'use client'
import classNames from "classnames";
import { motion, type Transition } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation";
import { type ReactNode } from "react"

export interface NavItemProps {
	href: string
	label: string
	icon?: ReactNode
	isPrimary?: boolean
}

interface MenuItemsProps {
	items: NavItemProps[]
}

const MENU_LAYOUT_ID = 'main-menu-selected-pill';
const PILL_TRANSITION: Transition = { type: 'spring', stiffness: 450, damping: 35 };

export function MenuItems({ items }: MenuItemsProps) {
	const path = usePathname();
	const isImagePage = path === '/' || path === '/index';
	const activeIndex = isImagePage
		? -1
		: items.findIndex((item) =>
			path === item.href || (item.href === '/trabalho' && path.startsWith('/trabalho'))
		);

	return (
		<ul className="hidden md:flex items-center justify-end gap-2.5 lg:gap-3 mr-2 lg:mr-6">
			{items.map(({ label, href, icon, isPrimary }, i) => {
				const isActive = i === activeIndex;

				if (isPrimary) {
					return (
						<li key={href}>
							<Link
								href={href}
								aria-current={isActive ? 'page' : undefined}
								className={classNames(
									"relative inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 font-sans text-xs font-semibold uppercase rounded-full whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
									{
										"bg-white text-primary hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-primary": isImagePage,
										"bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary focus-visible:ring-offset-neutral-light-1": !isImagePage,
										"ring-2 ring-primary/30": !isImagePage && isActive,
									}
								)}
							>
								<span>{label}</span>
								{icon}
							</Link>
						</li>
					);
				}

				return (
					<li key={href}>
						<Link
							href={href}
							className={classNames(
								"relative inline-flex items-center justify-center min-h-[44px] px-4 py-2 font-sans text-xs uppercase rounded-full whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
								{
									"font-semibold bg-transparent border border-white/80 text-white hover:bg-white/15 focus-visible:ring-white focus-visible:ring-offset-primary": isImagePage,
									"font-semibold bg-transparent text-neutral-dark-2 hover:bg-white hover:text-primary focus-visible:ring-primary focus-visible:ring-offset-neutral-light-1": !isImagePage && !isActive,
									"font-bold text-primary focus-visible:ring-primary focus-visible:ring-offset-neutral-light-1": !isImagePage && isActive,
								}
							)}
							aria-current={isActive ? 'page' : undefined}
						>
							{!isImagePage && isActive && (
								<motion.span
									aria-hidden="true"
									className="absolute inset-0 rounded-full bg-primary/10 border border-primary/25"
									layoutId={MENU_LAYOUT_ID}
									transition={PILL_TRANSITION}
								/>
							)}
							<span className="relative z-10 inline-flex items-center">
								{label}
							</span>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
