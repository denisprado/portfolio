import type { Metadata } from "next";
import { PageWrapper } from "@/components/page-wrapper";
import RowCard, { RowCardProps } from "@/components/rowCard";
import { Button } from "@/components/ui/button";
import configPromise from '@payload-config';
import Link from "next/link";
import { getPayload } from "payload";

export const metadata: Metadata = {
	title: 'Serviços · Platô Development',
	description: 'Desenvolvimento fullstack, Design Thinking, UX/UI e identidade visual sob medida.',
};

export default async function ServicesPage() {
	const payload = await getPayload({ config: configPromise })
	const services = (await payload.find({ collection: 'services', sort: 'order', limit: 100 })).docs
	const cards: RowCardProps[] = services.map(m => {
		return { id: m.id, title: m.title, description: m.description, thumbnail: m.image!, keys: m.skills! }
	})

	return (
		<PageWrapper className="overflow-x-clip bg-white">
			<section className="w-full bg-white pt-14 pb-10 sm:pt-20 lg:pt-24 lg:pb-16 px-6 sm:px-12 lg:px-20">
				<div className="mx-auto max-w-7xl flex justify-center">
					<h1 className="w-full max-w-5xl font-serif font-light text-center text-primary text-5xl sm:text-7xl lg:text-[6rem] leading-[1.05] text-balance">
						Da base ao topo,<br />
						tudo o que você precisa.
					</h1>
				</div>
			</section>

			{cards.length > 0 && <RowCard cards={cards} />}

			<section className="w-full border-t border-border bg-white py-14 sm:py-16 px-6 sm:px-12 lg:px-20">
				<div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
					<div>
						<h2 className="font-serif text-3xl sm:text-4xl text-neutral-dark-3 text-balance">
							Precisa tirar um projeto do papel?
						</h2>
						<p className="mt-2 max-w-xl text-base text-neutral-dark-2 text-pretty">
							Compartilhe seus objetivos e receba uma resposta em até 24h úteis.
						</p>
					</div>
					<Button asChild variant="default" className="shrink-0">
						<Link href="/contato?tipo=Website">Solicitar conversa</Link>
					</Button>
				</div>
			</section>
		</PageWrapper>
	);
}

export const revalidate = 60
