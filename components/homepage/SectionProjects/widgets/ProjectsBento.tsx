import { cn } from '@/lib/utils'
import { getTranslations } from 'next-intl/server'
import { BentoTile } from './BentoTile'
import { bentoGridClass, bentoTiles } from '../bento-layout'
import { ProjectsData } from '../constants'

type Props = {
	locale: string
	className?: string
	firstOnScreen?: boolean
	/** Уровень названий: на главной плитки стоят под h2, на странице проектов сразу под h1 */
	heading?: 'h2' | 'h3'
}

export async function ProjectsBento({ locale, className, firstOnScreen = false, heading = 'h3' }: Props) {
	const t = await getTranslations({ locale, namespace: 'SectionProjects' })

	return (
		<div className={cn('grid grid-cols-1 gap-4', bentoGridClass, className)}>
			{ProjectsData.map((project, index) => {
				const props = {
					project,
					locale,
					name: t(`projects.${project.name}.name`),
					description: t(`projects.${project.name}.company`),
					kind: t(`projects.${project.name}.kind`),
					moreLabel: t('moreButton'),
					config: bentoTiles[index],
					onScreen: firstOnScreen && index === 0,
					heading
				}
				return <BentoTile key={project.name} {...props} />
			})}
		</div>
	)
}
