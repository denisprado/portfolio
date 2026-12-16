import { getMediaUrl } from "@/app/helpers/media";
import { Container } from "@/components/container";
import { PageWrapper } from "@/components/page-wrapper";
import { Button } from "@/components/ui/button";
import configPromise from '@payload-config'
import Image from "next/image";
import Link from "next/link";
import { getPayload } from 'payload'
import { AboutImage } from "./AboutImage";

export default async function About() {
	const payload = await getPayload({ config: configPromise })
	const members = (await payload.find({ collection: 'members', limit: 100 })).docs

	return (
		<PageWrapper className="bg-white">
			<Container className="flex flex-col w-full lg:w-5/6 xl:w-4/6 gap-8 sm:gap-12 px-6 sm:px-12 lg:px-24 py-12 lg:py-16 mx-0 bg-white">
				<AboutImage />
				<h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-snug text-neutral-dark-3 max-w-[65ch] text-pretty">
					A Platô é o estúdio independente de design e desenvolvimento web liderado por Denis Forigo. Combinamos engenharia fullstack e design <i>centrado no humano</i> para criar experiências digitais sob medida.
				</h1>
			</Container>

			<section className="w-full bg-neutral-light-1 py-12 sm:py-20 px-6 sm:px-12 lg:px-24">
				<div className="mx-auto max-w-6xl flex flex-col gap-12">
					{members.map((member) => {
						const filename = typeof member.image !== 'number' ? member.image?.filename : undefined;
						const imageUrl = getMediaUrl(filename);
						const skills = (member.skills ?? [])
							.map((s) => ({ id: s.id ?? s.skill ?? '', text: s.skill?.trim() }))
							.filter((s): s is { id: string; text: string } => Boolean(s.text));

						return (
							<article
								key={member.id}
								className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start rounded-2xl border border-border bg-white p-6 sm:p-10 lg:p-12 shadow-sm"
							>
								{imageUrl && (
									<div className="md:col-span-4">
										<div className="relative aspect-square w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-neutral-light-1">
											<Image
												src={imageUrl}
												fill
												sizes="(max-width: 768px) 100vw, 320px"
												alt={member.title}
												className="object-cover object-center"
											/>
										</div>
									</div>
								)}

								<div className={imageUrl ? "md:col-span-8 flex flex-col gap-5" : "md:col-span-12 flex flex-col gap-5"}>
									<h2 className="font-serif text-3xl sm:text-5xl text-neutral-dark-3">
										{member.title}
									</h2>
									<p className="max-w-[65ch] text-base sm:text-lg leading-relaxed text-neutral-dark-2 text-pretty">
										{member.description}
									</p>
									{skills.length > 0 && (
										<ul className="flex flex-wrap gap-2 pt-2">
											{skills.map((skill, idx) => (
												<li
													key={`${skill.id}-${idx}`}
													className="rounded-full border border-border bg-neutral-light-1 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-neutral-dark-2"
												>
													{skill.text}
												</li>
											))}
										</ul>
									)}
								</div>
							</article>
						);
					})}
				</div>
			</section>

			<section className="w-full border-t border-border bg-white py-14 sm:py-16 px-6 sm:px-12 lg:px-24">
				<div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
					<div>
						<h2 className="font-serif text-3xl sm:text-4xl text-neutral-dark-3 text-balance">
							Vamos tirar sua ideia do papel?
						</h2>
						<p className="mt-2 max-w-xl text-base text-neutral-dark-2 text-pretty">
							Conte o que você precisa e alinhamos escopo, prazos e arquitetura diretamente.
						</p>
					</div>
					<Button asChild className="bg-primary text-white border-primary hover:bg-primary/90 shrink-0">
						<Link href="/contato">Falar com Denis</Link>
					</Button>
				</div>
			</section>
		</PageWrapper>
	);
}

export const revalidate = 60
