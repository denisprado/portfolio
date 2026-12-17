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
	{ href: "/quem-somos", label: "quem somos" },
	{ href: "/servicos", label: "serviços" },
	{ href: "/trabalho", label: "trabalho" },
	{ href: "/contato", label: "contato", icon: <FaEnvelope size={14} aria-hidden="true" />, isPrimary: true },
];

export const Header = () => {
	const [isHovered, setIsHovered] = useState(false);
	const [openPath, setOpenPath] = useState<string | null>(null);
	const path = usePathname();
	const mobileOpen = openPath === path;
	const isImagePage = path === '/' || path === '/index';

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
		<header
			className={classNames(
				"w-full bg-white",
				isImagePage ? "relative" : "sticky top-0 z-50 border-b border-border/60"
			)}
		>
			<Container className={classNames("z-50 flex flex-row items-center justify-between w-full", { 'absolute inset-x-0 top-0': isImagePage })}>
				<Link
					href="/"
					aria-label="Platô Development — Início"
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
				<>
					<div
						aria-hidden="true"
						onClick={() => setOpenPath(null)}
						className="md:hidden fixed inset-0 top-16 z-40 bg-black/40 backdrop-blur-[2px]"
					/>
					<div
						id="mobile-nav"
						className={classNames(
							"md:hidden fixed inset-x-0 top-16 z-50 w-full px-4 pb-5 pt-3 shadow-xl",
							{
								"bg-primary text-white border-t border-white/15": isImagePage,
								"bg-white text-neutral-dark-3 border-b border-border": !isImagePage,
							}
						)}
					>
						<ul className="flex flex-col gap-1.5">
							{items.map((item) => {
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
													"bg-white text-primary hover:bg-white/90 focus-visible:ring-white": isImagePage && item.isPrimary,
													"text-white hover:bg-white/15 focus-visible:ring-white": isImagePage && !item.isPrimary,
													"bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary": !isImagePage && item.isPrimary,
													"bg-primary/10 text-primary font-bold focus-visible:ring-primary": !isImagePage && isCurrent && !item.isPrimary,
													"text-neutral-dark-3 hover:bg-neutral-light-1 focus-visible:ring-primary": !isImagePage && !isCurrent && !item.isPrimary,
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
				</>
			)}
		</header>
	);
};
