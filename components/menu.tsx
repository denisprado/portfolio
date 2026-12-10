'use client'
import classNames from "classnames";
import { motion, type Transition } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react"

export interface NavItemProps {
	href: string
	label: string
	icon?: ReactNode
}

interface MenuItemsProps {
	items: NavItemProps[]
}

const MENU_LAYOUT_ID = 'main-menu-selected-pill';
const PILL_TRANSITION: Transition = { type: 'spring', stiffness: 450, damping: 35 };

export function MenuItems({ items }: MenuItemsProps) {
	const path = usePathname();
	const isHome = path === '/';
	const isImagePage = isHome || path === '/contato';
	const visibleItems = items.filter((item) => item.label !== 'home');
	const activeIndex = isHome
		? -1
		: visibleItems.findIndex((item) =>
			path === item.href || (item.href === '/trabalho' && path.startsWith('/trabalho'))
		);
	const [hoveredItem, setHoveredItem] = useState<{ path: string; index: number } | null>(null);
	const selectedIndex = hoveredItem?.path === path ? hoveredItem.index : activeIndex;

	return (
		<ul className="hidden md:flex items-center justify-end gap-3 mr-2 lg:mr-6">
			{visibleItems.map(({ label, href, icon }, i) => {
				const isSelected = i === selectedIndex;

				return (
					<li key={href}>
						<Link
							href={href}
							className={classNames(
								"relative inline-flex items-center justify-center min-h-[44px] px-4 py-2 font-sans text-xs font-semibold uppercase rounded-full whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
								{
									"bg-transparent border border-white text-white focus-visible:ring-white focus-visible:ring-offset-primary": isImagePage,
									"bg-white text-primary focus-visible:ring-primary focus-visible:ring-offset-neutral-light-1": !isImagePage,
								}
							)}
							onPointerEnter={() => setHoveredItem({ path, index: i })}
							onPointerLeave={() => setHoveredItem(null)}
							aria-label={icon ? label : undefined}
							aria-current={i === activeIndex ? 'page' : undefined}
						>
							{isSelected && (
								<motion.span
									aria-hidden="true"
									className="absolute inset-0 rounded-full bg-primary"
									layoutId={MENU_LAYOUT_ID}
									transition={PILL_TRANSITION}
								/>
							)}
							<span
								className={classNames("relative z-10 inline-flex items-center", {
									"text-white": isImagePage || isSelected,
									"text-primary": !isImagePage && !isSelected,
								})}
							>
								{icon ? (
									<>
										{icon}
										<span className="sr-only">{label}</span>
									</>
								) : (
									label
								)}
							</span>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
