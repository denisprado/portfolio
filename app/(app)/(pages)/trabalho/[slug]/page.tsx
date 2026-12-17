import type { Metadata } from "next";
import { getMediaUrl } from "@/app/helpers/media";
import Albums from "@/components/albums";
import Breadcrumb from "@/components/breadcrumb";
import { Button } from "@/components/ui/button";
import { getAlbumsByWorkId, getCategoryValue, getNextWorkById, getWorkBySlug } from "@/lib/works";
import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const data = await getWorkBySlug(slug);
	if (!data) {
		notFound();
	}
	return {
		title: `${data.title ?? 'Trabalho'} · Platô Development`,
		description: data.description ?? undefined,
	};
}

export default async function Work({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const data = await getWorkBySlug(slug);

	if (!data) {
		notFound();
	}

	const [albumsData, nextWork] = await Promise.all([
		getAlbumsByWorkId(data.id),
		getNextWorkById(data.id),
	]);

	const categoryObj = getCategoryValue(data.category);
	const categoryTitle = categoryObj?.title;
	const fallbackFilename = typeof data.image !== 'number' ? data.image?.filename : undefined;
	const fallbackImageUrl = getMediaUrl(fallbackFilename);
	const skillTags = (data.skills ?? [])
		.map((s) => s.skill?.trim())
		.filter((s): s is string => Boolean(s));
	const albumScopes = albumsData
		.map((a) => a.title?.trim())
		.filter((t): t is string => Boolean(t));
	const scopeSummary = (skillTags.length > 0 ? skillTags : albumScopes).join(' · ');

	const externalLinkLabel = data.url?.includes('github.com')
		? 'Ver no GitHub'
		: 'Visitar site ao vivo';

	return (
		<div className="flex flex-col w-full bg-neutral-light-1/70">
			<div className="bg-white border-b border-border px-6 sm:px-12 lg:px-20 py-1.5">
				<div className="mx-auto max-w-7xl">
					<Breadcrumb title={data.title ?? ''} />
				</div>
			</div>

			<div className="px-6 sm:px-12 lg:px-20 pb-14">
				<div className="mx-auto max-w-7xl my-10 sm:my-14 lg:my-16">
					<h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-neutral-dark-3 text-balance">
						{data.title}
					</h1>
					{data.description && (
						<p className="py-6 text-xl sm:text-2xl lg:text-3xl font-serif italic text-neutral-dark-2 max-w-[65ch] text-pretty">
							{data.description}
						</p>
					)}

					<div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
						<dl className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
							{categoryTitle && (
								<div>
									<dt className="text-xs font-semibold uppercase tracking-wider text-neutral-dark-1">
										Categoria
									</dt>
									<dd className="font-medium text-neutral-dark-3">{categoryTitle}</dd>
								</div>
							)}
							{scopeSummary && (
								<div>
									<dt className="text-xs font-semibold uppercase tracking-wider text-neutral-dark-1">
										Escopo
									</dt>
									<dd className="font-medium text-neutral-dark-3">{scopeSummary}</dd>
								</div>
							)}
						</dl>

						{data.url && (
							<a
								href={data.url}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
							>
								<span>{externalLinkLabel}</span>
								<ExternalLink size={16} aria-hidden="true" />
							</a>
						)}
					</div>
				</div>

				<Albums
					albums={albumsData}
					fallbackImageUrl={fallbackImageUrl}
					workTitle={data.title ?? ''}
				/>
			</div>

			<div className="border-t border-border bg-white px-6 sm:px-12 lg:px-20 py-12 sm:py-16">
				<div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
					<div>
						{nextWork && nextWork.slug && (
							<Link
								href={`/trabalho/${nextWork.slug}`}
								className="group inline-flex flex-col gap-1.5 rounded-xl p-2 -m-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
							>
								<span className="text-xs font-semibold uppercase tracking-wider text-neutral-dark-1/80">
									Próximo projeto
								</span>
								<span className="inline-flex items-center gap-2 font-serif text-2xl sm:text-4xl text-neutral-dark-3 group-hover:text-primary transition-colors">
									<span>{nextWork.title}</span>
									<ArrowRight size={22} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
								</span>
							</Link>
						)}
					</div>

					<div className="flex flex-col sm:flex-row sm:items-center md:justify-end gap-4">
						<p className="text-base text-neutral-dark-2">
							Tem um projeto parecido?
						</p>
						<Button asChild variant="default" className="w-fit">
							<Link href={`/contato?projeto=${encodeURIComponent(data.title ?? '')}`}>
								Fale conosco
							</Link>
						</Button>
					</div>
				</div>
			</div>
		</div>
	)
}
