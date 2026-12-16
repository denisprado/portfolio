import Album from '@/components/album'
import { Gallery } from '@/payload-types'

interface AlbumsProps {
	albums: Gallery[];
	fallbackImageUrl?: string | null;
	workTitle?: string;
}

const Albums = ({ albums, fallbackImageUrl, workTitle }: AlbumsProps) => {
	if (!albums || albums.length === 0) {
		return null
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
