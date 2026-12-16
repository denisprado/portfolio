import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkCard from "@/components/workCard"
import WorkIntro from "@/components/workIntro"
import { getCategoryBySlug, getWorkCardsByCategorySlug } from "@/lib/works"

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
	const { categoria } = await params;
	const category = await getCategoryBySlug(categoria);

	if (!category) {
		notFound();
	}

	return {
		title: `${category.title} · Trabalhos · Platô Development`,
		description: category.description,
	};
}

export default async function WorkList({ params }: { params: Promise<{ categoria: string }> }) {
	const { categoria } = await params;
	const category = await getCategoryBySlug(categoria);

	if (!category) {
		notFound();
	}

	const rowCards = await getWorkCardsByCategorySlug(categoria);

	return (
		<>
			<WorkIntro />
			<WorkCard cards={rowCards} />
		</>
	);
}

export const revalidate = 60;
