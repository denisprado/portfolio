import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@components/container";
import HomeHeroMedia from "@components/homeVideo";

export default function Home() {
	return (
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

			<Container className="relative z-20 w-full flex flex-col gap-8 sm:gap-12 px-6 pt-28 pb-16 sm:px-12 md:px-20 lg:px-32 lg:py-32">
				<h1 className="font-italic text-5xl sm:text-7xl lg:text-[6rem] leading-[1.05] text-white text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
					Sua presença digital
					<br />
					elevada ao nível mais alto.
				</h1>

				<div className="w-full max-w-xl">
					<p className="inline box-decoration-clone bg-primary/90 px-2 py-1 text-lg sm:text-2xl leading-relaxed text-white">
						Traga vida ao seu projeto com a Platô. Desenvolvimento de websites totalmente customizados e design personalizado para impulsionar sua presença online.
					</p>
				</div>

				<div className="pt-2">
					<Button asChild variant="default">
						<Link href="/servicos">
							Comece seu projeto agora
						</Link>
					</Button>
				</div>
			</Container>
		</section>
	);
}
