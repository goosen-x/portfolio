'use client'

import Image from 'next/image'
import Link from 'next/link'
import { TbWorld } from 'react-icons/tb'
import { FaLocationDot } from 'react-icons/fa6'

import { useTranslations } from 'next-intl'
import { ExperienceData } from '../SectionExperience'
import {
	ImageComparison,
	ImageComparisonImage,
	ImageComparisonSlider
} from '@/components/ui/image-comparison'

type Props = {
	itemData: ExperienceData
}

// Снимок занимает ширину колонки: на телефоне почти весь экран, от 1024px половину ленты
const sizes = '(max-width: 1023px) 85vw, 420px'

export const ExperienceItem = ({ itemData }: Props) => {
	const { company, job, city, companyUrl, description, images } = itemData
	const isMBA = company.toLowerCase().includes('mba')
	const isInspro = company.toLowerCase().includes('inspro')

	return (
		<div
			className='grid min-w-0 grid-cols-1 lg:grid-cols-2 gap-2 mb-4 py-4 sm:p-4'
			key={itemData.title}
		>
			<div>
				<p className='text-foreground text-4xl font-bold'>{company}</p>
				<p className='text-xl mb-4'>{job}</p>
			</div>
			<div className='flex flex-col gap-4'>
				<p className='flex gap-2  text-foreground'>
					<FaLocationDot className='text-foreground text-2xl' /> {city}
				</p>
				{companyUrl && (
					<Link
						className='flex min-w-0 items-start gap-2 text-foreground'
						href={companyUrl}
						target='_blank'
					>
						<TbWorld className='shrink-0 text-foreground text-2xl' /><span className='min-w-0 break-all'>{companyUrl}</span>
					</Link>
				)}
			</div>
			<p className='text-foreground lg:col-span-2 mb-4 text-sm md:text-base'>
				{description}
			</p>
			{images.length > 0 && isMBA ? (
				<>
					{/* First Image Comparison - Main Page */}
					<div className='w-full aspect-[4/3] md:h-52 md:aspect-auto'>
						<ImageComparison
							className='w-full h-full rounded-lg border'
							enableHover
							springOptions={{
								bounce: 0.3
							}}
						>
							<ImageComparisonImage
								src='/images/mba-main-new.webp'
								alt='MBA Main Page - New Version'
								position='left'
								sizes={sizes}
							/>
							<ImageComparisonImage
								src='/images/mba-main-old.webp'
								alt='MBA Main Page - Old Version'
								position='right'
								sizes={sizes}
							/>
							<ImageComparisonSlider className='w-0.5 bg-white/30 backdrop-blur-sm' />
						</ImageComparison>
					</div>

					{/* Second Image Comparison - Program Page */}
					<div className='w-full aspect-[4/3] md:h-52 md:aspect-auto'>
						<ImageComparison
							className='w-full h-full rounded-lg border'
							enableHover
							springOptions={{
								bounce: 0.3
							}}
						>
							<ImageComparisonImage
								src='/images/mba-program-new.webp'
								alt='MBA Program Page - New Version'
								position='left'
								sizes={sizes}
							/>
							<ImageComparisonImage
								src='/images/mba-program-old.webp'
								alt='MBA Program Page - Old Version'
								position='right'
								sizes={sizes}
							/>
							<ImageComparisonSlider className='w-0.5 bg-white/30 backdrop-blur-sm' />
						</ImageComparison>
					</div>
				</>
			) : isInspro ? (
				images.map((src, idx) => (
					<div key={idx} className='w-full aspect-[4/3] md:h-52 md:aspect-auto'>
						<div className='relative w-full h-full overflow-hidden rounded-lg'>
							<Image
								className='object-cover object-top transition-all duration-[3000ms] ease-in-out hover:object-bottom'
								src={src}
								fill
								sizes={sizes}
								alt='Inspro screenshot'
							/>
						</div>
					</div>
				))
			) : (
				images.map((src, idx) => (
					<div key={idx} className='w-full aspect-[4/3] md:h-52 md:aspect-auto'>
						<Image
							className='rounded-lg object-cover w-full h-full'
							src={src}
							alt='company screenshot'
							width={500}
							height={500}
							sizes={sizes}
						/>
					</div>
				))
			)}
		</div>
	)
}
