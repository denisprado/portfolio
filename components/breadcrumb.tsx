import { ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';

export default function BreadcrumbNav({ title }: { title: string }) {
	return (
		<nav aria-label="Breadcrumb">
			<ol className="flex flex-wrap items-center gap-1.5 text-sm text-neutral-dark-1">
				<li>
					<Link
						href="/"
						className="inline-flex items-center gap-1.5 min-h-[44px] px-1.5 rounded hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
					>
						<Home size={16} aria-hidden="true" />
						<span>Início</span>
					</Link>
				</li>
				<li aria-hidden="true" className="text-neutral-dark-1/60">
					<ChevronRight size={14} />
				</li>
				<li>
					<Link
						href="/trabalho"
						className="inline-flex items-center min-h-[44px] px-1.5 rounded hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
					>
						Trabalhos
					</Link>
				</li>
				<li aria-hidden="true" className="text-neutral-dark-1/60">
					<ChevronRight size={14} />
				</li>
				<li aria-current="page" className="font-medium text-neutral-dark-3 px-1.5">
					{title}
				</li>
			</ol>
		</nav>
	)
}
