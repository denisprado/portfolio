import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@components/container";
import HomeHeroMedia from "@components/homeVideo";
import WorkCard from "@components/workCard";
import { getFeaturedWorkCards } from "@/lib/works";

export const revalidate = 60;

export default async function Home() {
	const featuredWorks = await getFeaturedWorkCards(3);

	return (
		<>
			<section
				className="relative min-h-[100dvh] w-full overflow-x-clip bg-primary flex items-center"
				style={{
					backgroundImage: "url('/bg-video-image.webp')",
					backgroundSize: "cover",
					backgroundPosition: "center",
				}}
			>
				<HomeHeroMedia
					src="/bg-video.mp4"
					poster="/bg-video-image.webp"
					playbackRate={0.4}
				/>

				<Container className="relative z-20 w-full flex flex-col gap-8 sm:gap-10 px-6 pt-28 pb-16 sm:px-12 md:px-20 lg:px-32 lg:py-32">
					<h1 className="font-serif italic font-normal text-5xl sm:text-7xl lg:text-[6rem] leading-[1.05] text-white text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
						Sua presença digital
						<br />
						elevada ao nível mais alto.
					</h1>

					<p className="max-w-xl text-lg sm:text-2xl leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] text-pretty">
						Traga vida ao seu projeto com a Platô. Desenvolvimento de websites totalmente customizados e design personalizado para impulsionar sua presença online.
					</p>

					<div className="flex flex-wrap items-center gap-4 pt-2">
						<Button asChild variant="default">
							<Link href="/contato">
								Comece seu projeto
							</Link>
						</Button>
						<Link
							href="/trabalho"
							className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full border border-white/85 bg-primary/75 backdrop-blur-sm text-white text-base sm:text-lg font-medium hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
						>
							Ver projetos
						</Link>
					</div>
				</Container>
			</section>

			{featuredWorks.length > 0 && (
				<section className="w-full bg-white py-16 sm:py-24 px-6 sm:px-12 lg:px-20">
					<div className="mx-auto max-w-7xl">
						<div className="mb-10 flex flex-wrap items-end justify-between gap-4">
							<h2 className="font-serif text-3xl sm:text-5xl text-neutral-dark-3">
								Projetos recentes
							</h2>
							<Link
								href="/trabalho"
								className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1"
							>
								<span>Ver todos os projetos</span>
								<ArrowRight size={16} aria-hidden="true" />
							</Link>
						</div>
						<WorkCard cards={featuredWorks} embedded />
					</div>
				</section>
			)}

			<section className="w-full border-t border-border bg-neutral-light-1 py-16 sm:py-20 px-6 sm:px-12 lg:px-20">
				<div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
					<div>
						<h2 className="font-serif text-3xl sm:text-5xl text-neutral-dark-3 text-balance">
							Tem um projeto em mente?
						</h2>
						<p className="mt-3 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-dark-2 text-pretty">
							Converse diretamente com Denis Forigo para planejar, desenhar e construir o seu próximo produto digital.
						</p>
					</div>
					<Button asChild className="bg-primary text-white border-primary hover:bg-primary/90 shrink-0">
						<Link href="/contato">Vamos conversar</Link>
					</Button>
				</div>
			</section>
		</>
	);
}
