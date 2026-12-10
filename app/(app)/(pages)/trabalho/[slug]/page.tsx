import { notFound } from "next/navigation";
import Albums from "@/components/albums";
import Breadcrumb from "@/components/breadcumb";
import { getAlbumsByWorkId, getWorkBySlug } from "@/lib/works";

export const revalidate = 60

export default async function Work({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const data = await getWorkBySlug(slug);

	if (!data) {
		notFound();
	}

	const albumsData = await getAlbumsByWorkId(data.id);

	return (
		<div className="flex flex-col w-full bg-neutral-light-1/70">
			<div className="px-6 py-2 bg-white border-b border-neutral-light-3">
				<Breadcrumb title={data.title ?? ''} />
			</div>
			<div className="px-4 sm:px-8 pb-12">
				<div className="container px-4 sm:px-8 my-10 sm:my-16 lg:my-20">
					<h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-neutral-dark-3 text-balance">
						{data.title}
					</h1>
					{data.description && (
						<p className="py-6 text-xl sm:text-2xl lg:text-3xl font-italic text-neutral-dark-2 max-w-[65ch] text-pretty">
							{data.description}
						</p>
					)}
				</div>
				<Albums albums={albumsData} />
			</div>
		</div>
	)
}
