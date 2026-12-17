import { getMediaUrl } from '@/app/helpers/media';
import { Gallery, Media } from '@/payload-types';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';

const Mockup = ({ children, url }: { children: ReactNode; url: string }) => {
	const openLabel = url.includes('github.com') ? 'Abrir repositório' : 'Abrir site';
	return (
		<div className="w-full overflow-hidden rounded-xl border border-border bg-white shadow-sm">
			<div className="flex items-center gap-3 border-b border-border bg-neutral-light-1/70 px-4 py-2.5">
				<div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
					<span className="h-2.5 w-2.5 rounded-full bg-neutral-light-3" />
					<span className="h-2.5 w-2.5 rounded-full bg-neutral-light-3" />
					<span className="h-2.5 w-2.5 rounded-full bg-neutral-light-3" />
				</div>
				<Link
					href={url}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex min-h-[44px] flex-1 items-center justify-between gap-2 truncate rounded-md border border-border bg-white px-3.5 py-2 text-xs sm:text-sm text-neutral-dark-2 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
				>
					<span className="truncate">{url}</span>
					<span className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary">
						<span className="hidden sm:inline">{openLabel}</span>
						<ExternalLink size={14} aria-hidden="true" />
					</span>
				</Link>
			</div>
			<div className="relative flex w-full items-start justify-start bg-white">
				{children}
			</div>
		</div>
	);
};

interface AlbumProps {
	album: Gallery;
	fallbackImageUrl?: string | null;
	workTitle?: string;
}

const Album = ({ album, fallbackImageUrl, workTitle }: AlbumProps) => {
	const hasSidebar = Boolean(album.title || album.description);

	return (
		<section className="mx-auto max-w-7xl w-full flex flex-col gap-4 my-4 sm:my-6">
			<div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
				{hasSidebar && (
					<div className="flex flex-col w-full lg:w-3/12 gap-2 text-neutral-dark-3">
						{album.title && <h2 className="font-sans text-lg font-semibold">{album.title}</h2>}
						{album.description && <p className="text-sm sm:text-base text-neutral-dark-2 text-pretty">{album.description}</p>}
					</div>
				)}
				<div className="flex flex-col flex-1 w-full gap-4">
					{album?.images?.map((item) => {
						const file = typeof item.image !== 'number' ? (item.image as Media | null) : null;
						const mediaUrl = getMediaUrl(file?.filename);
						const mimeType = file?.mimeType ?? '';
						const isVideo = mimeType === 'mp4' || mimeType.startsWith('video/');
						const isTrustedEmbed = Boolean(item.iframe && item.iframe.includes('figma.com/embed'));
						const displayImageUrl = mediaUrl || fallbackImageUrl;
						const mockUrl = item.urlMock || (!isTrustedEmbed ? item.iframe : null);
						const imgWidth = file?.width || 1920;
						const imgHeight = file?.height || 1080;

						let content: ReactNode = null;

						if (isVideo && mediaUrl) {
							content = (
								<video
									autoPlay
									loop
									muted
									playsInline
									className="object-cover w-full h-full"
								>
									<source src={mediaUrl} type={mimeType === 'mp4' ? 'video/mp4' : mimeType} />
								</video>
							);
						} else if (isTrustedEmbed && item.iframe) {
							content = (
								<iframe
									src={item.iframe}
									title={album.title ? `Prévia de ${album.title}` : `Prévia de ${workTitle || 'projeto'}`}
									className="w-full border-0 h-[480px] sm:h-[680px] lg:h-[820px]"
								/>
							);
						} else if (displayImageUrl) {
							content = (
								<Image
									src={displayImageUrl}
									alt={item.description || album.title || workTitle || ''}
									width={imgWidth}
									height={imgHeight}
									sizes="(max-width: 1024px) 100vw, 75vw"
									className="w-full h-auto object-cover object-top"
								/>
							);
						}

						if (!content) {
							return null;
						}

						const caption = item.description?.trim();

						return (
							<div key={item.id} className="flex flex-col gap-2 mb-4">
								{mockUrl ? (
									<Mockup url={mockUrl}>{content}</Mockup>
								) : (
									<div className="w-full overflow-hidden rounded-xl border border-border bg-white shadow-sm">
										{content}
									</div>
								)}
								{caption && (
									<p className="text-xs sm:text-sm text-neutral-dark-2 px-1">
										{caption}
									</p>
								)}
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default Album
