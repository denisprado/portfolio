'use client'
import classNames from "classnames";
import Link from "next/link"
import { usePathname } from "next/navigation";

interface ItemsProps {
	href?: string | null
	label?: string | null
	handleClick?: () => void
}

interface SubMenuItemsProps {
	items: ItemsProps[]
}

export function SubMenuItems({ items }: SubMenuItemsProps) {
	const path = usePathname();
	const activeIndex = items.findIndex(item => item.href === path);

	return (
		<nav aria-label="Filtrar trabalhos por categoria">
			<ul className="relative flex flex-wrap items-center justify-center gap-2 sm:gap-3">
				{items.map(({ label, href, handleClick }, i) => {
					if (!href) return null;

					const isActive = i === activeIndex;

					return (
						<li key={`${href}-${i}`}>
							<Link
								href={href}
								onClick={handleClick}
								className={classNames(
									"relative inline-flex items-center justify-center min-h-[44px] px-4 py-2 font-sans text-xs font-semibold uppercase rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
									{
										"bg-primary border-primary text-white": isActive,
										"bg-white border-border text-primary hover:bg-primary/10 hover:border-primary/40": !isActive,
									}
								)}
								aria-current={isActive ? 'page' : undefined}
							>
								{label}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
