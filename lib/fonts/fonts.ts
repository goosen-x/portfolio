import localFont from 'next/font/local'

// Файлы урезаны до букв и знаков сайта: scripts/subset-fonts.sh
export const tekturFont = localFont({
	src: [
		{
			path: './Tektur-Regular.woff2',
			weight: '400',
			style: 'normal'
		},
		{
			path: './Tektur-Bold.woff2',
			weight: '700',
			style: 'normal'
		}
	]
})
