import '../globals.css'
import '@/lib/utils/suppress-warnings'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import { Footer } from '@/components/layout'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { tekturFont } from '@/lib/fonts/fonts'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { dev } from '@/lib/config/env'
import { ReactNode } from 'react'
import YandexMetrika from '@/components/analytics/YandexMetrika'
import AttributionTracker from '@/components/analytics/AttributionTracker'
import { ScrollToTop } from '@/components/global/ScrollToTop'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { BreadcrumbHeader } from '@/components/global'
import { SITE_URL } from '@/lib/constants/site'

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: 'Web Developer Dmitry Borisenko',
	description:
		'Projects and experience in web development: building modern applications using Next.js, Strapi, PostgreSQL, and other technologies.',
	verification: {
		yandex: ['d07382e3ad3d6a7a', '75ece4429a08dd76'],
		google: 'xdc-32SZXmV1Ksaje5lZls4uJChL9EgJE0Ne9QiCaqs'
	}
}

if (!dev) console.log = () => undefined

// todo http://localhost:3000/rufd (not found)

export function generateStaticParams() {
	return routing.locales.map(locale => ({ locale }))
}

export default async function RootLayout({
	children,
	params
}: Readonly<{
	children: ReactNode
	params: Promise<{ locale: string }>
}>) {
	const locale = (await params).locale
	if (!routing.locales.includes(locale as any)) notFound()
	setRequestLocale(locale)
	// В браузер уходят только переводы, которыми пользуются клиентские компоненты.
	// Остальные страница берёт на сервере, а widgets один весит 41 КБ
	const {
		widgets,
		Settings,
		MetaData,
		SectionProjects,
		SectionExperience,
		ProjectPages,
		projectsPage,
		textToSpeech,
		...clientMessages
	} = await getMessages()

	return (
		<html
			lang={locale}
			className='scroll-smooth scroll-pt-24'
			suppressHydrationWarning
		>
			<NextIntlClientProvider messages={clientMessages}>
				<body
					className={cn(
						'min-h-screen bg-background font-sans antialiased',
						tekturFont.className
					)}
				>
					<ThemeProvider attribute='class' defaultTheme='system' enableSystem>
						<YandexMetrika />
						<AttributionTracker />
						{children}
						<ScrollToTop />
					</ThemeProvider>
				</body>
			</NextIntlClientProvider>
		</html>
	)
}
