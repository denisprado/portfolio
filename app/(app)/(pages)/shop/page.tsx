import type { Metadata } from "next";
import { PageWrapper } from "@/components/page-wrapper";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
	title: 'Loja · Platô Development',
	description: 'Artes e produtos autorais da Platô na Colab55.',
};

export default async function Shop() {
	return (
		<PageWrapper className="flex flex-col bg-white">
			<div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-white px-6 py-3">
				<h1 className="font-serif text-2xl sm:text-3xl text-neutral-dark-3">Loja Platô</h1>
				<a
					href="https://www.colab55.com/@plato"
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-border text-sm font-medium text-primary hover:bg-neutral-light-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
				>
					<span>Abrir loja em nova aba</span>
					<ExternalLink size={16} aria-hidden="true" />
				</a>
			</div>
			<iframe
				src="https://www.colab55.com/@plato"
				title="Loja Platô na Colab55"
				className="w-full min-h-[75vh] h-[calc(100vh-120px)] border-0"
			/>
		</PageWrapper>
	);
}
