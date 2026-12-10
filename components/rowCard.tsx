import { getMediaUrl } from '@/app/helpers/media';
import { Media } from '@/payload-types';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, ReactElement } from 'react';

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

function FinalRow({ children, url, id }: { children: ReactElement, url?: boolean, id?: number | null }) {
	return url && id ? (
		<Link
			href={`/trabalho/${id}`}
			className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
		>
			{children}
		</Link>
	) : (
		<>{children}</>
	)
}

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
		<div className='px-6 sm:px-12 lg:px-24 py-8 lg:py-12 bg-neutral-light-1'>
			{cards && cards.map(card => {
				const filename = typeof card.thumbnail !== 'number' ? card.thumbnail?.filename : undefined;
				const imageUrl = getMediaUrl(filename);
				const metaItems = [
					...(card.keys?.map((key) => ({ id: key.id ?? key.skill ?? '', text: key.skill })).filter((item) => item.text) ?? []),
					...(card.category?.name ? [{ id: `cat-${card.category.id ?? card.category.name}`, text: card.category.name }] : []),
					...(card.clients?.name ? [{ id: `cli-${card.clients.id ?? card.clients.name}`, text: card.clients.name }] : []),
				];

				return (
					<FinalRow url={card.url} id={card.id} key={card.id}>
						<article className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-10 p-6 sm:p-10 lg:p-12 bg-white border-t border-neutral-dark-1 last:border-b lg:items-end">
							<div className='flex flex-col sm:flex-row sm:items-end justify-start w-full lg:w-3/5 gap-6'>
								{imageUrl && (
									<div className='w-36 h-36 sm:w-48 sm:h-48 shrink-0 overflow-hidden aspect-square grayscale'>
										<Image
											src={imageUrl}
											width={192}
											height={192}
											sizes="(max-width: 640px) 144px, 192px"
											alt={card.title ? card.title.replace(/<\/?br\s*\/?>/gi, ' ') : ''}
											className="w-full h-full object-cover object-center"
										/>
									</div>
								)}
								{card.title && (
									<h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl leading-tight text-neutral-dark-3 text-balance">
										{renderMultilineTitle(card.title)}
									</h2>
								)}
							</div>
							<div className="flex flex-col w-full lg:w-2/5">
								{card.description && (
									<p className="mb-4 text-sm sm:text-base leading-relaxed text-neutral-dark-2 text-pretty max-w-[65ch]">
										{card.description}
									</p>
								)}
								{metaItems.length > 0 && (
									<ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm font-medium text-neutral-dark-1">
										{metaItems.map((item, index) => (
											<li key={`${item.id}-${index}`}>{item.text}</li>
										))}
									</ul>
								)}
							</div>
						</article>
					</FinalRow>
				)
			})}
		</div>
	)
}

export default RowCard
