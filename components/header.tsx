'use client'
import { LogoHeader } from "@components/logoHeader";
import classNames from "classnames";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from 'react';
import { FaEnvelope } from 'react-icons/fa';
import { Container } from "./container";
import { MenuItems, type NavItemProps } from "./menu";

const items: NavItemProps[] = [
	{ href: "/", label: "home" },
	{ href: "/quem-somos", label: "quem somos" },
	{ href: "/servicos", label: "serviços" },
	{ href: "/trabalho", label: "trabalho" },
	{ href: "/shop", label: "loja" },
	{ href: "/contato", label: "contato", icon: <FaEnvelope size={18} aria-hidden="true" /> },
];

export const Header = () => {
	const [isHovered, setIsHovered] = useState(false);
	const [openPath, setOpenPath] = useState<string | null>(null);
	const path = usePathname();
	const mobileOpen = openPath === path;
	const isImagePage = path === '/' || path === '/contato';
	const mobileItems = items.filter((item) => item.label !== 'home');

	useEffect(() => {
		if (!mobileOpen) {
			return;
		}
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpenPath(null);
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [mobileOpen]);

	return (
		<header className="relative w-full bg-white">
			<Container className={classNames("z-50 flex flex-row items-center justify-between w-full", { 'absolute inset-x-0 top-0': isImagePage })}>
				<Link
					href="/"
					className={classNames(
						"h-16 flex items-center shrink-0 px-4 sm:px-6 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-sm",
						{
							"bg-transparent w-auto md:w-[260px] lg:w-[320px] overflow-visible focus-visible:ring-white focus-visible:ring-offset-primary": isImagePage,
							"bg-white w-16 transition-[width] duration-300 ease-out overflow-hidden focus-visible:ring-primary focus-visible:ring-offset-white": !isImagePage,
							"md:w-24": !isImagePage && !isHovered,
							"md:w-[240px]": !isImagePage && isHovered,
						}
					)}
					onMouseEnter={() => setIsHovered(true)}
					onMouseLeave={() => setIsHovered(false)}
					onFocus={() => setIsHovered(true)}
					onBlur={() => setIsHovered(false)}
				>
					<LogoHeader isImagePage={isImagePage} isHovered={isHovered} />
				</Link>

				<nav
					aria-label="Navegação principal"
					className={classNames("flex-1 h-16 px-4 py-2 flex items-center justify-end",
						{ 'bg-transparent': isImagePage, 'bg-neutral-light-1': !isImagePage },
					)}
				>
					<MenuItems items={items} />

					<button
						type="button"
						className={classNames(
							"md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
							{
								"border-white/80 bg-primary/80 text-white focus-visible:ring-white focus-visible:ring-offset-primary": isImagePage,
								"border-border bg-white text-primary focus-visible:ring-primary focus-visible:ring-offset-neutral-light-1": !isImagePage,
							}
						)}
						aria-expanded={mobileOpen}
						aria-controls="mobile-nav"
						aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
						onClick={() => setOpenPath((prev) => (prev === path ? null : path))}
					>
						{mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
					</button>
				</nav>
			</Container>

			{mobileOpen && (
				<div
					id="mobile-nav"
					className={classNames(
						"md:hidden z-50 w-full px-4 pb-4 pt-2 shadow-lg",
						{
							"fixed inset-x-0 top-16 bg-primary text-white border-t border-white/15": isImagePage,
							"relative bg-white text-neutral-dark-3 border-b border-border": !isImagePage,
						}
					)}
				>
					<ul className="flex flex-col gap-1.5">
						{mobileItems.map((item) => {
							const isCurrent =
								path === item.href ||
								(item.href === '/trabalho' && path.startsWith('/trabalho'));

							return (
								<li key={item.href}>
									<Link
										href={item.href}
										aria-current={isCurrent ? 'page' : undefined}
										onClick={() => setOpenPath(null)}
										className={classNames(
											"flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 rounded-lg font-sans text-sm font-semibold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2",
											{
												"bg-white text-primary": isImagePage && isCurrent,
												"text-white hover:bg-white/15 focus-visible:ring-white": isImagePage && !isCurrent,
												"bg-primary text-white": !isImagePage && isCurrent,
												"text-neutral-dark-3 hover:bg-neutral-light-1 focus-visible:ring-primary": !isImagePage && !isCurrent,
											}
										)}
									>
										<span>{item.label}</span>
										{item.icon}
									</Link>
								</li>
							);
						})}
					</ul>
				</div>
			)}
		</header>
	);
};
