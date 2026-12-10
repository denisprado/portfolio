import { Container } from "@/components/container";
import { PageWrapper } from "@/components/page-wrapper";
import RowCard, { RowCardProps } from "@/components/rowCard";
import configPromise from '@payload-config';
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
		</PageWrapper>
	);
}

export const revalidate = 60
