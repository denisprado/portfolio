import { getMediaUrl } from '@/app/helpers/media';
import Image from 'next/image';
import Link from 'next/link';

import { Media, WorksCategory } from '@/payload-types';
import { ReactElement } from 'react';

export type RowCardProps = {
	id: number,
	slug: string,
	title: string | null,
	description?: string | null,
	keys?: string[],
	color?: string,
	thumbnail?: Media | null | number,
	category?: WorksCategory | number,
	url?: string | null,
}

type CardsProps = { cards: RowCardProps[] }

function FinalRow({ children, card }: { children: ReactElement, card: RowCardProps }) {
	return card.slug ? (
		<Link
			href={`/trabalho/${card.slug}`}
			className="block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-light-1"
		>
			{children}
		</Link>
	) : (
		<>{children}</>
	)
}

const WorkCard = ({ cards }: CardsProps) => {
	return (
		<div className="grid w-full gap-6 lg:gap-8 px-6 sm:px-12 lg:px-20 py-10 lg:py-14 bg-neutral-light-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{cards &&
				cards.map((card) => {
					const filename = typeof card.thumbnail !== 'number' ? card.thumbnail?.filename : undefined;
					const imageUrl = getMediaUrl(filename);
					const categoryTitle = typeof card.category === 'object' ? (card.category as WorksCategory).title : undefined;

					return (
						<article key={card.id} className="relative">
							<FinalRow card={card}>
								<div className="group relative overflow-hidden rounded-3xl border border-primary/40 bg-white shadow-sm">
									<div className="relative size-full aspect-square overflow-hidden rounded-3xl">
										{imageUrl ? (
											<Image
												src={imageUrl}
												fill
												sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
												alt={card.title ?? ''}
												className="object-cover object-left-top transition-transform duration-300 ease-out group-hover:scale-105"
											/>
										) : (
											<div className="flex items-center justify-center size-full bg-secondary">
												<Image
													src="/images/logo-signal.svg"
													width={140}
													height={140}
													alt={card.title ?? ''}
												/>
											</div>
										)}
									</div>
									<div className="absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300">
										{card.title && (
											<h2 className="text-xl font-medium font-sans text-white">
												{card.title}
											</h2>
										)}
										{categoryTitle && (
											<span className="bg-white text-primary text-xs font-semibold mt-2 px-2 py-0.5 rounded self-start">
												{categoryTitle}
											</span>
										)}
									</div>
								</div>
							</FinalRow>
						</article>
					);
				})}
		</div>
	);
}

export default WorkCard
