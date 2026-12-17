import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
	{ href: "/", label: "Início" },
	{ href: "/quem-somos", label: "Quem somos" },
	{ href: "/servicos", label: "Serviços" },
	{ href: "/trabalho", label: "Trabalho" },
	{ href: "/contato", label: "Contato" },
];

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="w-full border-t border-neutral-dark-1 bg-neutral-dark-3 text-neutral-light-1">
			<div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20 py-12 sm:py-16">
				<div className="grid grid-cols-1 md:grid-cols-12 gap-10">
					<div className="md:col-span-5 flex flex-col gap-4">
						<Link
							href="/"
							className="inline-flex min-h-[44px] w-fit items-center py-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-dark-3"
						>
							<Image
								src="/images/logo-home.svg"
								alt="Platô Development"
								width={168}
								height={31}
								className="h-8 w-auto"
							/>
						</Link>
						<p className="max-w-sm text-sm leading-relaxed text-neutral-light-2 text-pretty">
							Estúdio independente de design e desenvolvimento web liderado por Denis Forigo.
						</p>
					</div>

					<div className="md:col-span-4">
						<h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-wider text-neutral-light-3">
							Navegação
						</h2>
						<ul className="flex flex-col gap-1">
							{NAV_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="inline-flex min-h-[44px] items-center text-sm text-neutral-light-1 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm px-1 -mx-1"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div className="md:col-span-3">
						<h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-wider text-neutral-light-3">
							Contato e Loja
						</h2>
						<ul className="flex flex-col gap-1">
							<li>
								<a
									href="mailto:contato@plato.dev.br"
									className="inline-flex min-h-[44px] items-center text-sm text-neutral-light-1 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm px-1 -mx-1"
								>
									contato@plato.dev.br
								</a>
							</li>
							<li>
								<Link
									href="/shop"
									className="inline-flex min-h-[44px] items-center text-sm text-neutral-light-1 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm px-1 -mx-1"
								>
									Loja (Colab55)
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-neutral-dark-1 pt-6 text-xs text-neutral-light-3">
					<p>© {currentYear} Platô Development. Todos os direitos reservados.</p>
				</div>
			</div>
		</footer>
	);
}
