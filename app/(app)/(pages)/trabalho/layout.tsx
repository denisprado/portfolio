import { Container } from "@/components/container"
import { PageWrapper } from "@/components/page-wrapper"

export default async function WorkLayout({
	children
}: {
	children: React.ReactNode
}) {
	return (
		<PageWrapper className="overflow-x-clip bg-white">
			<Container className="flex flex-col w-full bg-white">
				{children}
			</Container>
		</PageWrapper>
	);
}

export const revalidate = 60;
