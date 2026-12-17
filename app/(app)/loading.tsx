import { PageWrapper } from "@components/page-wrapper";

export default function Loading() {
	return (
		<PageWrapper className="relative min-h-screenHeightWithoutHeader bg-neutral-light-1 flex items-center justify-center">
			<span role="status" className="text-neutral-dark-2 text-sm font-medium">
				Carregando...
			</span>
		</PageWrapper>
	);
}
