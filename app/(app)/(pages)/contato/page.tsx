import ContactForm from '@/components/contact';
import { Container } from '@/components/container';
import { PageWrapper } from '@/components/page-wrapper';
import Image from 'next/image';

const ContatoPage = () => {
	return (
		<PageWrapper className="relative min-h-screen overflow-x-clip bg-neutral-dark-3">
			<Image
				src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
				alt=""
				fill
				priority
				quality={80}
				sizes="100vw"
				className="z-0 object-cover opacity-40"
			/>
			<div className="pointer-events-none absolute inset-0 z-0 bg-black/30" />
			<Container className="relative z-10 flex flex-col w-full px-6 pt-28 pb-16 sm:px-10">
				<div className="flex justify-center w-full mb-8">
					<h1 className="w-full max-w-3xl font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-center text-white text-balance">
						Como podemos te ajudar?
					</h1>
				</div>
				<ContactForm />
			</Container>
		</PageWrapper>
	);
};

export default ContatoPage;
