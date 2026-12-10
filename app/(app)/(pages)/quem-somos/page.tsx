import { Container } from "@/components/container";
import { PageWrapper } from "@/components/page-wrapper";
import RowCard, { RowCardProps } from "@/components/rowCard";
import { AboutImage } from "./AboutImage";
import configPromise from '@payload-config'
import { getPayload } from 'payload'

export default async function About() {
	const payload = await getPayload({ config: configPromise })
	const members = (await payload.find({ collection: 'members', limit: 100 })).docs
	const cards: RowCardProps[] = members.map(m => {
		return { id: m.id, title: m.title, description: m.description, thumbnail: m.image!, keys: m.skills! }
	})

	return (
		<PageWrapper className="bg-white">
			<Container className="flex flex-col w-full lg:w-5/6 xl:w-4/6 gap-8 sm:gap-12 px-6 sm:px-12 lg:px-24 py-12 lg:py-16 mx-0 bg-white">
				<AboutImage />
				<h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-snug text-neutral-dark-3 max-w-[65ch] text-pretty">
					Na Platô, somos especializados em criar experiências digitais incríveis. Combinamos uma expertise abrangente e profunda em Tecnologia da Informação com pensamento e metodologia do Design <i>centrados no humano</i>. Tudo para atender às necessidades específicas de cada cliente.
				</h1>
			</Container>
			<RowCard cards={cards} />
		</PageWrapper>
	);
}

export const revalidate = 60
