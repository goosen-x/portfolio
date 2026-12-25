import BreadcrumbHeader from '@/components/global/BreadcrumbHeader'
import { Footer } from '@/components/layout'
import { setRequestLocale } from 'next-intl/server'
import { ReactNode } from 'react'

type Props = {
	children: ReactNode
	params: Promise<{ locale: string }>
}

export default async function OtherLayout({ children, params }: Props) {
	setRequestLocale((await params).locale)

	return (
		<main className='min-h-screen w-full'>
			<BreadcrumbHeader />
			{children}
			<Footer />
		</main>
	)
}
