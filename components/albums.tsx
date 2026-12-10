import Album from '@/components/album'
import { Gallery } from '@/payload-types'

const Albums = ({ albums }: { albums: Gallery[] }) => {
	if (!albums || albums.length === 0) {
		return null
	}

	return (
		<div className='flex flex-col gap-8'>
			{albums.map((album) => (
				<Album key={album.id} album={album} />
			))}
		</div>
	)
}

export default Albums
