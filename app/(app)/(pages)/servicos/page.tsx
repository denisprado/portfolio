import { Container } from "@/components/container";
import { PageWrapper } from "@/components/page-wrapper";
import RowCard, { RowCardProps } from "@/components/rowCard";
import { Button } from "@/components/ui/button";
import configPromise from '@payload-config';
import Link from "next/link";
import { getPayload } from "payload";

export default async function ServicesPage() {
	const payload = await getPayload({ config: configPromise })
	const services = (await payload.find({ collection: 'services', sort: 'order', limit: 100 })).docs
	const cards: RowCardProps[] = services.map(m => {
		return { id: m.id, title: m.title, description: m.description, thumbnail: m.image!, keys: m.skills! }
	})

	return (
		<PageWrapper className="overflow-x-clip bg-white">
			<Container className="flex flex-col w-full bg-white">
				<div className="w-full flex pt-20 pb-12 sm:pt-32 lg:pt-40 lg:pb-24 justify-center relative">
					<h1 className="z-10 w-full max-w-5xl px-6 font-serif font-light text-center text-primary text-5xl sm:text-7xl lg:text-[6rem] leading-[1.05] text-balance">
						Da base ao topo,<br />
						tudo o que você precisa.
					</h1>
				</div>
				{cards.length > 0 && <RowCard cards={cards} />}
			</Container>

			<section className="w-full border-t border-border bg-white py-14 sm:py-16 px-6 sm:px-12 lg:px-24">
				<div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
					<div>
						<h2 className="font-serif text-3xl sm:text-4xl text-neutral-dark-3 text-balance">
							Precisa tirar um projeto do papel?
						</h2>
						<p className="mt-2 max-w-xl text-base text-neutral-dark-2 text-pretty">
							Compartilhe seus objetivos e receba uma resposta em até 24h úteis.
						</p>
					</div>
					<Button asChild className="bg-primary text-white border-primary hover:bg-primary/90 shrink-0">
						<Link href="/contato">Solicitar conversa</Link>
					</Button>
				</div>
			</section>
		</PageWrapper>
	);
}

export const revalidate = 60
