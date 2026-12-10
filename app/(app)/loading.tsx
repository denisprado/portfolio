import { PageWrapper } from "@components/page-wrapper";

export default function Loading() {
	return (
		<PageWrapper className="relative min-h-screenHeightWithoutHeader bg-primary flex items-center justify-center">
			<span role="status" className="text-white/90 text-sm font-medium">
				Carregando...
			</span>
		</PageWrapper>
	);
}
