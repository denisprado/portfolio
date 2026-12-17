import type { Metadata } from 'next';
import { getMediaUrl } from '@/app/helpers/media';
import ContactForm from '@/components/contact';
import { PageWrapper } from '@/components/page-wrapper';
import configPromise from '@payload-config';
import { Mail } from 'lucide-react';
import Image from 'next/image';
import { Suspense } from 'react';
import { getPayload } from 'payload';

export const metadata: Metadata = {
	title: 'Contato · Platô Development',
	description: 'Fale com a Platô Development sobre seu próximo website, produto digital ou identidade visual.',
};

export const revalidate = 60;

export default async function ContatoPage() {
	const payload = await getPayload({ config: configPromise });
	const member = (await payload.find({ collection: 'members', limit: 1 })).docs[0];
	const avatarFilename = member && typeof member.image !== 'number' ? member.image?.filename : undefined;
	const avatarUrl = getMediaUrl(avatarFilename);

	return (
		<PageWrapper className="bg-white">
			<section className="w-full bg-white pt-12 pb-10 sm:pt-16 sm:pb-12 px-6 sm:px-12 lg:px-20">
				<div className="mx-auto max-w-7xl flex flex-col gap-5">
					<h1 className="max-w-3xl font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-neutral-dark-3 text-balance">
						Vamos conversar sobre o seu projeto.
					</h1>
					<p className="max-w-[65ch] text-base sm:text-lg leading-relaxed text-neutral-dark-2 text-pretty">
						Respondemos em até 24h úteis, diretamente com quem vai projetar e construir sua solução.
					</p>
				</div>
			</section>

			<section className="w-full bg-neutral-light-1 py-12 sm:py-16 px-6 sm:px-12 lg:px-20">
				<div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
					<div className="lg:col-span-5 flex flex-col gap-6 rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm">
						<div>
							<p className="text-xs font-semibold uppercase tracking-wider text-neutral-dark-1 mb-1">
								Canal direto
							</p>
							<a
								href="mailto:contato@plato.dev.br"
								className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
							>
								<Mail size={18} aria-hidden="true" />
								<span>contato@plato.dev.br</span>
							</a>
						</div>

						<div className="flex items-center gap-4 border-t border-border pt-6">
							{avatarUrl && (
								<div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-border bg-neutral-light-1">
									<Image
										src={avatarUrl}
										fill
										sizes="56px"
										alt={member?.title ?? 'Denis Forigo'}
										className="object-cover"
									/>
								</div>
							)}
							<div>
								<p className="font-sans text-base font-semibold text-neutral-dark-3">
									{member?.title ?? 'Denis Forigo'}
								</p>
								<p className="text-sm text-neutral-dark-2">
									Design &amp; Desenvolvimento Fullstack
								</p>
							</div>
						</div>
					</div>

					<div className="lg:col-span-7">
						<Suspense fallback={<div className="min-h-[480px] rounded-2xl border border-border bg-white p-8 shadow-sm" />}>
							<ContactForm />
						</Suspense>
					</div>
				</div>
			</section>
		</PageWrapper>
	);
}
