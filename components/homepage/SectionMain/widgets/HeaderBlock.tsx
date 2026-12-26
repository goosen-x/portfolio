'use client'

import { Block } from '@/components/ui/block'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import React, { useSyncExternalStore } from 'react'
import { FiArrowRight } from 'react-icons/fi'

import avatarImg from '@/public/images/avatar.webp'

const getTimeOfDay = () => {
	const hour = new Date().getHours()

	if (hour >= 5 && hour < 12) {
		return 'morning'
	} else if (hour >= 12 && hour < 18) {
		return 'afternoon'
	} else if (hour >= 18 && hour < 23) {
		return 'evening'
	} else {
		return 'night'
	}
}

const subscribeNoop = () => () => {}

export const HeaderBlock = () => {
	const t = useTranslations('SectionMain')
	// На сервере и при гидратации — 'morning', на клиенте — по местному времени
	const timeOfDay = useSyncExternalStore(
		subscribeNoop,
		getTimeOfDay,
		() => 'morning'
	)

	return (
		<Block className='col-span-12 min-w-0 row-span-2 md:col-span-8 animate-fade-in-up'>
			<Image
				className='group-hover/block:z-0 mb-4 size-20 rounded-full object-cover group-hover/block:w-32 group-hover/block:h-32 transition-all duration-500'
				src={avatarImg.src}
				width={128}
				height={128}
				loading='eager'
				fetchPriority='high'
				alt='Дмитрий Борисенко'
			/>
			<h1 className='mb-12 text-foreground font-medium leading-tight'>
				<span className='text-foreground/70 text-lg sm:text-2xl block mb-2'>
					{t(`greeting.${timeOfDay}`)}
				</span>
				<span className='text-accent text-2xl sm:text-4xl md:group-hover/block:text-5xl font-bold block transition-all duration-500 break-words'>
					{t('namePrefix')} {t('name')}
				</span>
				<span className='block text-xl sm:text-3xl break-words'>
					{t('job')}
				</span>
			</h1>
			<Link
				className='group-hover/block:translate-x-2 transition w-fit flex items-center gap-2 text-violet-600 dark:text-violet-400 hover:underline duration-500'
				href='#contact'
			>
				{t('contact')}{' '}
				<FiArrowRight className='group-hover/block:scale-x-150 transition-all duration-500' />
			</Link>
		</Block>
	)
}
