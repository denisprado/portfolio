import { RowCardProps } from "@/components/workCard";
import { slugify } from "@/app/helpers/functions";
import { Gallery, Work, WorksCategory } from "@/payload-types";
import configPromise from "@payload-config";
import { getPayload } from "payload";

const getPayloadClient = () => getPayload({ config: configPromise });

export const getCategoryValue = (category: Work["category"]): WorksCategory | undefined => {
	if (!category || typeof category === "number") {
		return undefined;
	}

	return typeof category.value === "number" ? undefined : (category.value as WorksCategory);
};

const getWorkSlug = (work: Pick<Work, "slug" | "title">) => work.slug || slugify(work.title ?? "");
const getCategorySlug = (category?: WorksCategory) =>
	category ? category.slug || slugify(category.title ?? "") : undefined;

export const mapWorkToRowCard = (work: Work): RowCardProps => ({
	id: work.id,
	slug: getWorkSlug(work),
	title: work.title,
	description: work.description,
	color: "hsl(var(--primary))",
	thumbnail: work.image,
	category: getCategoryValue(work.category),
	url: work.url ?? null,
});

export async function getAllWorkCards() {
	const payload = await getPayloadClient();
	const dataWork = await payload.find({
		collection: "works",
		sort: "order",
		depth: 1,
		limit: 100,
	});

	return dataWork.docs.map(mapWorkToRowCard);
}

export async function getFeaturedWorkCards(count = 3) {
	const allCards = await getAllWorkCards();
	return allCards.slice(0, count);
}

export async function getCategoryBySlug(categorySlug: string): Promise<WorksCategory | null> {
	const payload = await getPayloadClient();
	const result = await payload.find({
		collection: "worksCategory",
		sort: "id",
		limit: 100,
	});

	return result.docs.find((cat) => getCategorySlug(cat) === categorySlug) ?? null;
}

export async function getWorkCardsByCategorySlug(categorySlug: string) {
	const payload = await getPayloadClient();
	const worksResult = await payload.find({
		collection: "works",
		sort: "order",
		depth: 1,
		limit: 100,
	});

	return worksResult.docs
		.filter((work) => getCategorySlug(getCategoryValue(work.category)) === categorySlug)
		.map(mapWorkToRowCard);
}

export async function getWorkBySlug(slug: string) {
	const payload = await getPayloadClient();
	const workResult = await payload.find({
		collection: "works",
		depth: 1,
		limit: 1,
		where: {
			slug: {
				equals: slug,
			},
		},
	});

	if (workResult.docs[0]) {
		return workResult.docs[0];
	}

	const fallbackResult = await payload.find({
		collection: "works",
		depth: 1,
		limit: 1000,
	});

	return fallbackResult.docs.find((work) => getWorkSlug(work) === slug) ?? null;
}

export async function getNextWorkById(workId: number): Promise<RowCardProps | null> {
	const allWorks = await getAllWorkCards();
	if (allWorks.length <= 1) {
		return null;
	}

	const currentIndex = allWorks.findIndex((work) => work.id === workId);
	if (currentIndex === -1) {
		return allWorks[0];
	}

	return allWorks[(currentIndex + 1) % allWorks.length];
}

export async function getAlbumsByWorkId(workId: number): Promise<Gallery[]> {
	const payload = await getPayloadClient();
	const albumsResult = await payload.find({
		collection: "gallery",
		depth: 1,
		limit: 100,
	});

	return albumsResult.docs.filter((album) => {
		if (!album.work || album.work.relationTo !== "works") {
			return false;
		}

		return typeof album.work.value === "number"
			? album.work.value === workId
			: album.work.value.id === workId;
	});
}
