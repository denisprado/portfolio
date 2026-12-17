import Album from '@/components/album'
import { Gallery } from '@/payload-types'
import Image from 'next/image'

interface AlbumsProps {
	albums: Gallery[];
	fallbackImageUrl?: string | null;
	workTitle?: string;
}

const Albums = ({ albums, fallbackImageUrl, workTitle }: AlbumsProps) => {
	if (!albums || albums.length === 0) {
		if (!fallbackImageUrl) {
			return null
		}

		return (
			<div className="mx-auto max-w-7xl w-full my-4 sm:my-6 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
				<Image
					src={fallbackImageUrl}
					alt={workTitle || ''}
					width={1920}
					height={1080}
					sizes="(max-width: 1024px) 100vw, 80vw"
					className="w-full h-auto object-cover object-top"
				/>
			</div>
		)
	}

	return (
		<div className='flex flex-col gap-8'>
			{albums.map((album) => (
				<Album
					key={album.id}
					album={album}
					fallbackImageUrl={fallbackImageUrl}
					workTitle={workTitle}
				/>
			))}
		</div>
	)
}

export default Albums
