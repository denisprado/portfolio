import { getMediaUrl } from '@/app/helpers/media';
import { Media } from '@/payload-types';
import Image from 'next/image';
import { Fragment } from 'react';

type CategoryProps = {
	id?: number;
	name?: string | null;
}
type ClientsProps = {
	id?: number;
	name?: string | null;
}

type KeysProps = {
	id?: string | null;
	skill?: string | null;
}

export type RowCardProps = {
	id: number,
	title: string | null,
	description?: string | null,
	keys?: KeysProps[] | null,
	color?: string | null,
	thumbnail?: Media | null | number,
	category?: CategoryProps | null,
	clients?: ClientsProps | null,
	url?: boolean,
}

type CardsProps = { cards: RowCardProps[] }

function renderMultilineTitle(title: string) {
	const parts = title.split(/<\/?br\s*\/?>/i);
	return parts.map((part, index) => (
		<Fragment key={index}>
			{part}
			{index < parts.length - 1 && <br />}
		</Fragment>
	));
}

const RowCard = ({ cards }: CardsProps) => {
	return (
		<div className="w-full bg-neutral-light-1 py-10 sm:py-16 px-6 sm:px-12 lg:px-20">
			<div className="mx-auto max-w-7xl flex flex-col gap-6">
				{cards && cards.map(card => {
					const filename = typeof card.thumbnail !== 'number' ? card.thumbnail?.filename : undefined;
					const imageUrl = getMediaUrl(filename);
					const metaItems = [
						...(card.keys?.map((key) => ({ id: key.id ?? key.skill ?? '', text: key.skill })).filter((item) => item.text) ?? []),
						...(card.category?.name ? [{ id: `cat-${card.category.id ?? card.category.name}`, text: card.category.name }] : []),
						...(card.clients?.name ? [{ id: `cli-${card.clients.id ?? card.clients.name}`, text: card.clients.name }] : []),
					];

					return (
						<article
							key={card.id}
							className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-10 p-6 sm:p-10 lg:p-12 rounded-2xl border border-border bg-white shadow-sm lg:items-start"
						>
							<div className="flex flex-col sm:flex-row sm:items-start justify-start w-full lg:w-1/2 gap-6">
								{imageUrl && (
									<div className="w-28 h-28 sm:w-36 sm:h-36 shrink-0 overflow-hidden rounded-xl border border-border bg-neutral-light-1">
										<Image
											src={imageUrl}
											width={144}
											height={144}
											sizes="(max-width: 640px) 112px, 144px"
											alt={card.title ? card.title.replace(/<\/?br\s*\/?>/gi, ' ') : ''}
											className="w-full h-full object-cover object-center"
										/>
									</div>
								)}
								{card.title && (
									<h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-neutral-dark-3 text-balance">
										{renderMultilineTitle(card.title)}
									</h2>
								)}
							</div>
							<div className="flex flex-col w-full lg:w-1/2">
								{card.description && (
									<p className="mb-4 text-sm sm:text-base leading-relaxed text-neutral-dark-2 text-pretty max-w-[65ch]">
										{card.description}
									</p>
								)}
								{metaItems.length > 0 && (
									<ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-border pt-4 mt-2 text-sm font-medium text-neutral-dark-1">
										{metaItems.map((item, index) => (
											<li key={`${item.id}-${index}`} className="flex items-center gap-2">
												<span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
												<span>{item.text}</span>
											</li>
										))}
									</ul>
								)}
							</div>
						</article>
					)
				})}
			</div>
		</div>
	)
}

export default RowCard
