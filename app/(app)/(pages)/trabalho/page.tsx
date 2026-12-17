import type { Metadata } from "next";
import WorkCard from "@/components/workCard"
import WorkIntro from "@/components/workIntro"
import { getAllWorkCards } from "@/lib/works"

export const metadata: Metadata = {
	title: 'Trabalho · Platô Development',
	description: 'Projetos selecionados de desenvolvimento web, UX/UI e identidade visual.',
};

export default async function Work() {
	const rowCards = await getAllWorkCards();

	return (
		<>
			<WorkIntro />
			<WorkCard cards={rowCards} />
		</>
	);
}

export const revalidate = 60;
