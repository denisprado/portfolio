import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@components/container";
import { PageWrapper } from "@components/page-wrapper";

export default function NotFound() {
	return (
		<PageWrapper className="min-h-screenHeightWithoutHeader bg-neutral-light-1 flex items-center">
			<Container className="flex flex-col items-center px-6 py-20 text-center">
				<h1 className="mb-4 font-serif text-5xl sm:text-7xl text-neutral-dark-3">
					Ops! Página não encontrada
				</h1>
				<p className="mx-auto max-w-xl text-base sm:text-xl text-neutral-dark-2 text-pretty">
					O endereço que você procurou não existe ou foi movido.
				</p>

				<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
					<Button asChild className="bg-primary text-white border-primary hover:bg-primary/90">
						<Link href="/">Voltar para a home</Link>
					</Button>
					<Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
						<Link href="/trabalho">Ver trabalhos</Link>
					</Button>
				</div>
			</Container>
		</PageWrapper>
	);
}
