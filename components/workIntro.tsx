import { slugify } from "@/app/helpers/functions"
import { SubMenuItems } from "@/components/submenu"
import configPromise from '@payload-config'
import { getPayload } from "payload"


const WorkIntro = async () => {
	const payload = await getPayload({ config: configPromise })

	const dataCategories = await payload.find({
		collection: 'worksCategory',
		sort: 'id',
		limit: 100,
	})
	const categories = dataCategories.docs
	const menuCategoriesItems = categories
		.map((cat) => {
			const categorySlug = cat.slug || (cat.title ? slugify(cat.title) : "")
			return {
				href: categorySlug ? "/trabalho/categoria/" + categorySlug : "",
				label: cat.title
			}
		})
		.filter((item) => item.href)
	menuCategoriesItems.unshift({ href: '/trabalho', label: "todos" })

	return (
		<>
			<div className="relative flex justify-center w-full mt-4 sm:mt-8 mb-4 sm:mb-8">
				<h1 className="z-10 w-full max-w-5xl px-6 py-6 sm:p-10 font-serif font-light text-center text-3xl sm:text-5xl lg:text-6xl leading-tight text-neutral-dark-3 text-balance">
					Criamos trabalhos bonitos, funcionais e com tecnologias avançadas que elevam e unificam as experiências em todas as superfícies da marca.
				</h1>
			</div>

			<div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-6 sm:px-10 py-6 justify-center">
				<p className="text-sm font-medium uppercase text-neutral-dark-2">Filtros:</p>
				<SubMenuItems items={menuCategoriesItems} />
			</div>
		</>
	)
}

export default WorkIntro;
