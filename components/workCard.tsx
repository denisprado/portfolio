import { getMediaUrl } from '@/app/helpers/media';
import classNames from 'classnames';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Media, WorksCategory } from '@/payload-types';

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

type CardsProps = {
	cards: RowCardProps[];
	embedded?: boolean;
};

function getGridSpanClass(total: number, index: number) {
	if (total === 1) return 'md:col-span-6';
	if (total === 2 || total === 4) return 'md:col-span-3';
	if (total % 3 === 1) return index < 4 ? 'md:col-span-3' : 'md:col-span-2';
	if (total % 3 === 2) return index < 2 ? 'md:col-span-3' : 'md:col-span-2';
	return 'md:col-span-2';
}

const WorkCard = ({ cards, embedded = false }: CardsProps) => {
	const wrapperClass = embedded
		? 'w-full'
		: 'w-full px-6 sm:px-12 lg:px-20 py-10 lg:py-14 bg-neutral-light-1';

	if (!cards || cards.length === 0) {
		return (
			<div className={wrapperClass}>
				<div className="mx-auto max-w-xl rounded-2xl border border-border bg-white p-8 text-center">
					<p className="text-base text-neutral-dark-2">
						Nenhum projeto encontrado nesta categoria.
					</p>
					<Link
						href="/trabalho"
						className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
					>
						Ver todos os projetos
					</Link>
				</div>
			</div>
		);
	}

	const HeadingTag = embedded ? 'h3' : 'h2';

	return (
		<div className={wrapperClass}>
			<div className={classNames('grid w-full grid-cols-1 md:grid-cols-6 gap-6 lg:gap-8', { 'mx-auto max-w-7xl': !embedded })}>
				{cards.map((card, index) => {
					const filename = typeof card.thumbnail !== 'number' ? card.thumbnail?.filename : undefined;
					const imageUrl = getMediaUrl(filename);
					const categoryTitle = typeof card.category === 'object' ? (card.category as WorksCategory).title : undefined;
					const hasDistinctExcerpt = Boolean(
						card.description && card.description.trim() !== (card.title ?? '').trim()
					);
					const spanClass = getGridSpanClass(cards.length, index);

					const cardBody = (
						<div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
							<div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-light-1">
								{imageUrl ? (
									<Image
										src={imageUrl}
										fill
										sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
										alt={card.title ?? ''}
										className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
									/>
								) : (
									<div className="flex items-center justify-center size-full bg-secondary">
										<Image
											src="/images/logo-signal.svg"
											width={120}
											height={120}
											alt={card.title ?? ''}
										/>
									</div>
								)}
							</div>

							<div className="flex flex-1 flex-col gap-2.5 border-t border-border bg-white p-5 sm:p-6">
								{categoryTitle && (
									<span className="self-start rounded-full bg-neutral-light-1 px-2.5 py-1 text-xs font-semibold text-primary">
										{categoryTitle}
									</span>
								)}
								{card.title && (
									<HeadingTag className="font-serif text-2xl sm:text-3xl leading-snug text-neutral-dark-3 transition-colors group-hover:text-primary">
										{card.title}
									</HeadingTag>
								)}
								{hasDistinctExcerpt && (
									<p className="line-clamp-2 text-sm leading-relaxed text-neutral-dark-2 text-pretty">
										{card.description}
									</p>
								)}
								<span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-wide text-primary">
									<span>Ver projeto</span>
									<ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
								</span>
							</div>
						</div>
					);

					return (
						<article key={card.id} className={classNames('relative', spanClass)}>
							{card.slug ? (
								<Link
									href={`/trabalho/${card.slug}`}
									className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
								>
									{cardBody}
								</Link>
							) : (
								cardBody
							)}
						</article>
					);
				})}
			</div>
		</div>
	);
}

export default WorkCard
